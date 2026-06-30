"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import LoadingScreen from "@/components/LoadingScreen";

export default function SplashPage() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const handleFinish = () => {
    setLoading(false);
    router.push("/lobby");
  };

  if (loading) {
    return <LoadingScreen duration={3000} onFinish={handleFinish} />;
  }

  return null;
}
