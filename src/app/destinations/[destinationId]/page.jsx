import { notFound } from "next/navigation";
import DestinationDetails from "@/components/DestinationDetails";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

const API_URL = process.env.API_URL ?? "http://localhost:5000";

async function getDestination(destinationId) {
  if (!/^[a-f\d]{24}$/i.test(destinationId)) return null;

  try {
    // ১. সেশন ও টোকেন নেওয়ার অংশটি try ব্লকের ভেতরে আনা হলো
    const jwtToken = await auth.api.getToken({
      headers: await headers(),
    });

    // ২. টোকেন না থাকলে undefined না পাঠিয়ে এখানেই রিটার্ন করা হলো
    if (!jwtToken?.token) {
      return null;
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/destination/${destinationId}`, {
      cache: "no-store",
      headers: {
        // ৩. স্ট্যান্ডার্ড Bearer ফরম্যাটে টোকেন পাঠানো হচ্ছে
        authorization: `Bearer ${jwtToken.token}`,
      },
    });

    if (!res.ok) return null;

    const data = await res.json();
    return data?._id ? data : null;
  } catch (error) {
    console.error("Error fetching destination:", error);
    return null;
  }
}

export default async function DestinationPage({ params }) {
  const { destinationId } = await params;
  const destinationDetails = await getDestination(destinationId);

  if (!destinationDetails) notFound();

  return <DestinationDetails destinationDetails={destinationDetails} />;
}