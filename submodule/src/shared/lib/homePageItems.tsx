import { getItem, type TMenuItem } from "../helpers";
import OrganizationIcon from "../lib/icons/Company.svg";
import Contractor from "../lib/icons/Contractor.svg";
import Clients from "../lib/icons/Account.svg";

export const homePageItems: TMenuItem[] = [
  getItem(
    "Organization",
    "organizations",
    <img src={OrganizationIcon} alt="Organization" />
  ),
  getItem(
    "Contractors",
    "Contractors",
    <img src={Contractor} alt="Contractor" />
  ),
  getItem("Clients", "clients", <img src={Clients} alt="Clients" />),
];
