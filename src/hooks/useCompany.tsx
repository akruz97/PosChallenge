import { useState } from "react";
import { companies as dataCompanies } from "../data/companies";
import { Company } from "../interfaces";

export const useCompany = () => {
  const [companies, setCompanies] = useState<Company[] | []>(dataCompanies);

  return {
    companies,
    setCompanies,
  };
};
