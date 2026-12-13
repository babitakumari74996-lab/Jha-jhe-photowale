import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { services, packages, eventTypes } from "@/lib/studio";
import { and, eq, gte, count } from "drizzle-orm";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
const clean = (value: unknown, max: number) => typeof value === "string" ? value.replace(/[\u0000-\u001f\u007f<>]/g, "").trim().slice(0, max) : "";
const error = (message: string, status = 400) => Response.json({ error: message }, { status });

export async function POST(request: Request) {
  try {
    if (!request.headers.get("content-type")?.includes("application/json")) return error("Please submit a valid enquiry.");
    const text = await request.text(); if (text.length > 16000) return error("Your enquiry is too large.", 413);
    let body: Record<string, unknown>;
    try { body = JSON.parse(text); } catch { return error("Invalid enquiry data."); }
    if (!body || typeof body !== "object" || Array.isArray(body)) return error("Invalid enquiry data.");
    if (clean(body.website, 200)) return error("Unable to submit this request.");
    const fullName = clean(body.fullName, 120); const phone = clean(body.phone, 24); const email = clean(body.email, 254); const eventType = clean(body.eventType, 80); const eventDate = clean(body.eventDate, 10); const eventLocation = clean(body.eventLocation, 300); const preferredPackage = clean(body.preferredPackage, 160); const requirements = clean(body.requirements, 3000); const submissionKey = clean(body.submissionKey, 64);
    if (fullName.length < 2) return error("Please enter your full name.");
    const digits = phone.replace(/\D/g, ""); if (digits.length < 10 || digits.length > 15) return error("Please enter a valid phone number.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return error("Please enter a valid email address.");
    if (!eventTypes.includes(eventType)) return error("Please select an event type.");
    if (eventLocation.length < 2) return error("Please enter your event location.");
    if (eventDate && (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || Number.isNaN(Date.parse(eventDate)) || new Date(eventDate).toISOString().slice(0, 10) !== eventDate || eventDate < new Date().toISOString().slice(0, 10))) return error("Please choose a valid current or future event date.");
    if (!/^[a-zA-Z0-9-]{16,64}$/.test(submissionKey)) return error("Please refresh the page and try again.");
    const serviceIds = Array.isArray(body.selectedServices) ? [...new Set(body.selectedServices.filter((s): s is string => typeof s === "string" && (services.some(i => i.slug === s) || s === "consultation")))] : [];
    const packageIds = Array.isArray(body.selectedPackages) ? [...new Set(body.selectedPackages.filter((s): s is string => typeof s === "string" && packages.some(i => i.slug === s)))] : [];
    if (!serviceIds.length && !packageIds.length) return error("Please select at least one service or ask us to help you choose.");
    const customization: Record<string, string[]> = {};
    if (body.customization && typeof body.customization === "object" && !Array.isArray(body.customization)) { for (const [key, value] of Object.entries(body.customization)) { const item = services.find(s => s.slug === key) || packages.find(p => p.slug === key); if (item && Array.isArray(value)) customization[key] = [...new Set(value.filter((v): v is string => typeof v === "string" && item.customization.includes(v)))]; } }
    const [existing] = await db.select({ reference: enquiries.reference }).from(enquiries).where(eq(enquiries.submissionKey, submissionKey)).limit(1);
    if (existing) return Response.json({ success: true, reference: existing.reference, duplicate: true });
    const [recent] = await db.select({ total: count() }).from(enquiries).where(and(eq(enquiries.phone, phone), gte(enquiries.createdAt, new Date(Date.now() - 60 * 60 * 1000))));
    if (recent.total >= 5) return error("You’ve sent several enquiries recently. Please call or WhatsApp us to continue.", 429);
    const reference = `JJP-${new Date().getFullYear()}-${randomUUID().slice(0, 6).toUpperCase()}`;
    const [saved] = await db.insert(enquiries).values({ reference, submissionKey, fullName, phone, email: email || null, eventType, eventDate: eventDate || null, eventLocation, selectedServices: serviceIds, selectedPackages: packageIds, customization, preferredPackage: preferredPackage || null, requirements: requirements || null }).onConflictDoNothing({ target: enquiries.submissionKey }).returning({ reference: enquiries.reference });
    if (saved) return Response.json({ success: true, reference: saved.reference }, { status: 201 });
    const [duplicate] = await db.select({ reference: enquiries.reference }).from(enquiries).where(eq(enquiries.submissionKey, submissionKey)).limit(1);
    return Response.json({ success: true, reference: duplicate?.reference });
  } catch (err) { console.error("Enquiry submission failed:", err instanceof Error ? err.message : "Unknown database error"); return error("We couldn’t save your enquiry right now. Please try again or contact us on WhatsApp.", 500); }
}
