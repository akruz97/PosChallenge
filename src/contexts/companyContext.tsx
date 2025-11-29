import React, { createContext, useState } from "react";
import { companies as dataCompanies } from "../data/companies";
import { Company } from "../interfaces";

export const CompaniesContext = createContext({
  companies: [] as Company[],
  addCompany: (company: Company) => {},
});

export const CompaniesProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [companies, setCompanies] = useState<Company[] | []>(dataCompanies);

  const addCompany = (company: Company) => {
    setCompanies((prev) => [...prev, company]);
  };

  return (
    <CompaniesContext.Provider value={{ companies, addCompany }}>
      {children}
    </CompaniesContext.Provider>
  );
};
