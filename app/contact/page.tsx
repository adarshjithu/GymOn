import React from "react";
import { getPublicContactInfo } from "@/app/api/server/contactApis";
import ContactClient from "@/components/ContactClient";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const contactInfo = await getPublicContactInfo();

  return <ContactClient initialContactInfo={contactInfo} />;
}
