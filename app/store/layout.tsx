import StoreLayout from "~/components/store/StoreLayout";

export default function RootStoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StoreLayout>{children}</StoreLayout>;
}
