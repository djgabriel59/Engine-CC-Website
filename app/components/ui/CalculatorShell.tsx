import type { ReactNode } from "react";

export default function CalculatorShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h1 className="text-2xl py-6 font-bold text-gray-900 dark:text-white">
        {title}
      </h1>
      <form className="max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
        {children}
      </form>
    </section>
  );
}
