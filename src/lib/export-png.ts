export async function toPng(
  wrapperElement: HTMLElement,
  fileName: string,
): Promise<void> {
  const { toBlob } = await import("html-to-image");
  const viewport = wrapperElement.querySelector(
    ".react-flow__viewport",
  ) as HTMLElement | null;

  if (!viewport) return;

  const blob = await toBlob(viewport, {
    backgroundColor: "#ffffff",
    filter: (node: HTMLElement) => {
      // Exclude controls and minimap from export
      if (
        node.classList?.contains("react-flow__controls") ||
        node.classList?.contains("react-flow__minimap") ||
        node.classList?.contains("react-flow__panel")
      ) {
        return false;
      }
      return true;
    },
  });

  if (!blob) return;

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${fileName.replace(/\s+/g, "_")}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
