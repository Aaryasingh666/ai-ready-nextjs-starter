import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getUser } from "@/data/users";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> => {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) {
    return { title: "User not found" };
  }

  return {
    title: `${user.name} — User Details`,
    description: `View details for ${user.name} (${user.email})`,
  };
};

const UserDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const { id } = await params;
  const user = await getUser(id);

  if (!user) notFound();

  return (
    <section>
      <h1>{user.name}</h1>

      <dl
        style={{
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: "8px 24px",
          maxWidth: 400,
        }}
      >
        <dt style={{ opacity: 0.7 }}>ID</dt>
        <dd style={{ margin: 0 }}>{user.id}</dd>
        <dt style={{ opacity: 0.7 }}>Email</dt>
        <dd style={{ margin: 0 }}>{user.email}</dd>
        <dt style={{ opacity: 0.7 }}>Phone</dt>
        <dd style={{ margin: 0 }}>{user.phone}</dd>
      </dl>

      <p style={{ marginTop: 24 }}>
        <Link href="/users">← Back to users</Link>
      </p>
    </section>
  );
};

export default UserDetailPage;
