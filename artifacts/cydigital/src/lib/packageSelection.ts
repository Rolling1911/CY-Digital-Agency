export type PackageSelection = {
  name: string;
  price: string;
};

export const PACKAGE_SELECTION_EVENT = "cy-digital-package-selected";

const pendingSelections: PackageSelection[] = [];

export function publishPackageSelection(selection: PackageSelection) {
  pendingSelections.push(selection);

  window.dispatchEvent(
    new CustomEvent(PACKAGE_SELECTION_EVENT, {
      detail: selection,
    })
  );
}

export function consumePackageSelections(): PackageSelection[] {
  return pendingSelections.splice(0);
}
