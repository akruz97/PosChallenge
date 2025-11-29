import { useContext } from "react";
import { Alert } from "react-native";
import { CompaniesContext } from "../contexts/companyContext";
import { Company } from "../interfaces";

export const useCompany = () => {
  //   const [companies, setCompanies] = useState<Company[] | []>(dataCompanies);

  const { companies, addCompany } = useContext(CompaniesContext);

  const addNewCompany = (company: Company) => {
    try {
      if (validateRucExists(company.ruc)) {
        Alert.alert("Error", "El RUC ya está en uso");
        return null;
      }
      const newId = companies.length + 1;
      company.id = newId;
      addCompany(company);
      return true;
    } catch (error) {
      Alert.alert("Error", "No se pudo agregar la empresa.");
      return null;
    }
  };

  const validateRucExists = (ruc: string) => {
    return companies.some((company: Company) => company.ruc === ruc);
  };

  return {
    companies,
    addNewCompany,
  };
};
