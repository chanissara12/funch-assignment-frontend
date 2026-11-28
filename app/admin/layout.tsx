import Header from "../components/header"

export default function UserLayout({ children }: LayoutProps<"/">) {
  return (
    <div>
      <Header />
      {children}
    </div>
  );
}
