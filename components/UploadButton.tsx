"use client";

import { useRouter } from "next/navigation";

export default function UploadButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push("/upload")}
      className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-xl"
    >
      + New Project
    </button>
  );
}