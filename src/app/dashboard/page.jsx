import Link from "next/link";

export default function Dashboard() {
  return (
    <Link
      style={{
        padding: "10px 10px",
        backgroundColor: "green",
        textDecoration: "none",
      }}
      href={"/group"}
    >
      Create a group
    </Link>
  );
}
