import Image from "next/image";

export default function Home() {
  return (
    <div>
      <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-blue-900 text-white">
        <Image src="/unom-logo.png" alt="UNOM Logo" width={200} height={200} />
        <div className="bg-blue-800 p-5 rounded mt-10">
          <h1 className="text-4xl font-bold mb-8">
            Welcome to UNOM Exams Tool
          </h1>
          <p className="text-lg mb-4">
            This is an experimental tool to help UNOM students prepare for their
            exams.
          </p>
        </div>
      </main>
    </div>
  );
}
