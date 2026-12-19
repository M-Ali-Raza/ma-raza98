async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500 dark:border-neutral-800">
      © <Year /> Muhammad Ali Raza. Built with Next.js and Tailwind CSS.
    </footer>
  );
}