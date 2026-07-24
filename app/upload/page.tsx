"use client";

import { useRef, useState } from "react";

export default function UploadPage() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    return (
        <main className="min-h-screen bg-zinc-900 text-white flex items-center justify-center p-10">
            <div className="w-full max-w-3xl bg-zinc-800 rounded-2xl p-10">

                <h1 className="text-4xl font-bold mb-8">
                    New Project
                </h1>

                <label className="block mb-2 text-zinc-300">
                    Project Name
                </label>

                <input
                    type="text"
                    placeholder="e.g. Kitchen Knife Demo"
                    className="w-full p-4 rounded-xl bg-zinc-700 outline-none mb-8"
                />

                <label className="block mb-2 text-zinc-300">
                    Upload Video
                </label>

                <label className="border-2 border-dashed border-zinc-600 rounded-2xl h-64 flex flex-col items-center justify-center text-zinc-400 cursor-pointer hover:border-blue-500 transition">

                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="video/*"
                        className="hidden"
                        onChange={(event) => {
                            if (event.target.files && event.target.files[0]) {
                                setSelectedFile(event.target.files[0]);
                            }
                        }}
                    />


                    {selectedFile ? (
                        <>
                            <p className="text-xl text-green-400">
                                ✅ {selectedFile.name}
                            </p>

                            <p className="mt-2 text-zinc-400">
                                Ready to upload
                            </p>
                        </>
                    ) : (
                        <>
                            <p className="text-xl">
                                📹 Drag & Drop your video here
                            </p>

                            <p className="mt-2">
                                or click to browse
                            </p>
                        </>
                    )}

                </label>

                <button className="mt-8 bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-xl font-semibold">
                    Create Project
                </button>

            </div>
        </main>
    );
}