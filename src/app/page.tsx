// import { Suspense } from "react";
// import { getUsers } from "@/data/users";
// import UserTabs from "@/components/user/UserTabs";
// import UserList from "@/components/user/UserList";
// import UserCreateForm from "@/components/user/UserCreateForm";
// import UserEditForm from "@/components/user/UserEditForm";
// import ToastFromParams from "@/components/common/ToastFromParams"; 

type Tab = "list" | "create" | "edit";

// const HomePage = async ({ searchParams }: { searchParams: Promise<{ tab?: Tab }> }) => {
const HomePage = () => {
  
  // const { tab = "list" } = await searchParams;
  // const users = await getUsers();

  return (
    <section>

      {/* Suspense required — useSearchParams needs boundary in Next 15 */}
      {/* <Suspense fallback={null}>
        <ToastFromParams />
      </Suspense> */}

      <h1>home</h1>
      {/* <p>
        <small>
          Demo uses JSONPlaceholder. Changes won't persist — see{" "}
          <code>docs/decisions/004-fake-api.md</code>
        </small>
      </p>
      <UserTabs active={tab} />

      {tab === "list" && <UserList users={users} />}
      {tab === "create" && <UserCreateForm />}
      {tab === "edit" && <UserEditForm users={users} />} */}
    </section>
  );
}

export default HomePage