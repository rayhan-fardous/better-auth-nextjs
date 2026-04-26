import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";


const DashboardPage = async() => {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  const user = session?.user;
  if(!user){
    redirect('/auth/signin');
  }

  return (
    <div>
      <h2>This is DashBoard Page!</h2>
    </div>
  );
};

export default DashboardPage;