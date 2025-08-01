import { auth, currentUser } from "@clerk/nextjs/server"; // ✅ Server-only methods
import { redirect } from "next/navigation";
import DashboardContent from "@/components/DashboardContent";
import Navbar from "@/components/Navbar";
import { CloudUpload } from "lucide-react";

export default async function DashboardPage() {
  // ✅ Runs server-side
  const { userId, sessionId } = await auth();
  console.log("userId:", userId, "sessionId:", sessionId);

  const user = await currentUser();
  console.log("user:", user); // log this too

  if (!userId) {
    // ✅ Redirects before rendering anything if unauthenticated
    redirect("/sign-in?redirect_url=/dashboard");
  }

  // ✅ Avoid passing full Clerk object to client
  const serializedUser = user
    ? {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        imageUrl: user.imageUrl,
        username: user.username,
        emailAddress: user.emailAddresses?.[0]?.emailAddress,
      }
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-default-50">
      <Navbar user={serializedUser} />

      <main className="flex-1 container mx-auto py-8 px-6">
        <DashboardContent
          userId={userId}
          userName={
            user?.firstName ||
            user?.fullName ||
            user?.emailAddresses?.[0]?.emailAddress ||
            "there"
          }
        />
      </main>

      <footer className="bg-default-50 border-t border-default-200 py-6">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <CloudUpload className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-bold">Droply</h2>
            </div>
            <p className="text-default-500 text-sm">
              &copy; {new Date().getFullYear()} Droply
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
