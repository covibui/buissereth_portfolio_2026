import { redirect } from "next/navigation";

/** The work index is a slide on the home page now. Old links still land on it. */
export default function WorkPage() {
  redirect("/#work");
}
