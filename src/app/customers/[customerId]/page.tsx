"use client";

import { useParams } from "next/navigation";

import { CustomerProfileView } from "@/components/customer-management/CustomerProfileView";
import { getCustomerProfile } from "@/lib/customer-management/placeholders";

export default function CustomerProfilePage() {
  const params = useParams<{ customerId: string }>();
  const customerId = params?.customerId ?? "customer-001";
  const customer = getCustomerProfile(customerId);

  return <CustomerProfileView customer={customer} />;
}