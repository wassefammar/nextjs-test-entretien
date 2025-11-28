import { Company } from "@/lib/models/company";
import { ICompanyRepository } from "../../repositories/CompanyRepository";
import { sharedMemory } from "./SharedMemory";

export class MemoryCompanyRepository implements ICompanyRepository {
    async readCompanyById(id: number): Promise<Company> {
    const company = sharedMemory.companies.find((comp)=>comp.id === id)
    if(company){
        return company
    }
    else{
        throw new Error("La société rattachée n’existe pas");
    }
        
    }
 
    async readCompanies(): Promise<Company[]> {
        return [];
    }
}