/**
 * Metadata lives on the page so each locale can set its own title and
 * description. This layout only exists to keep the route segment.
 */
export default function FreeReadingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
