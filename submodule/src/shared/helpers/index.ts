import type { MenuProps } from "antd";

export type TMenuItem = Required<MenuProps>["items"][number];
export const getItem = (
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: TMenuItem[]
): TMenuItem => {
  return {
    key,
    icon,
    children,
    label,
  } as TMenuItem;
};
