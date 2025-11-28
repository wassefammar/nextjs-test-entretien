'use server';

import { companyRepository, operationRepository } from "../config";
import { CreateOperation } from "../models/operation";


export async function  createOperation(operation:CreateOperation) {
    const date = new Date()

    const company = await companyRepository.readCompanyById(operation.companyId);
 
    const operations = await operationRepository.readOperations();

    const commercialeName = operations.find(
        (op) => op.commercialName===operation.commercialName && 
        Math.abs(Math.abs(op.deliveryDate.getFullYear()-date.getFullYear())*12- Math.abs(op.deliveryDate.getMonth()-date.getMonth()))<=10*12 );
    // diffèrence en mois pour etre plus précis (10 ans x 12 mois)
    if(!company){
        throw new Error("La société rattachée n’existe pas")
    }     

    if(commercialeName){
        throw new Error("Une opération portant le même nom existe déjà")
    }

    if(operation.commercialName.length >24){
        throw new Error('Le nom d’une opération ne doit pas dépasser 24 caractères')
    }

    return operationRepository.addOperation(operation)

    
}