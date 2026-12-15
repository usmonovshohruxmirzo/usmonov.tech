import { NotFoundView } from "@/components/NotFoundView";

export const metadata = {
  title: "Page not found",
  description: "The page you are looking for does not exist or has moved.",
};

export default function NotFoundPage() {
  return <NotFoundView />;
}
