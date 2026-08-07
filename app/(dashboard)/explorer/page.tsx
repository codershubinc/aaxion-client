import { Metadata } from "next";
import ExplorerClientPage from "./ExplorerClientPage";

export const metadata: Metadata = {
  title: "File Explorer | Aaxion Cloud",
  description: "Browse cloud directories, manage files, and preview media documents.",
};

export default function ExplorerPage() {
  return <ExplorerClientPage />;
}
