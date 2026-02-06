import { FiLoader } from "react-icons/fi";

export default function Loading() {
  return (
    <>
      <main className="w-full min-h-screen bg-blue-900 flex justify-center items-center">
        <section className="w-full px-10 py-10 max-w-md bg-white rounded-lg flex flex-col items-center">
          <FiLoader className="animate-spin" size={130} />
        </section>
      </main>
    </>
  );
}
