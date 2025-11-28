import { CreateOperation, Operation } from "../models/operation";

export interface IOperationRepository {
    readOperations(): Promise<Operation[]>;
    deleteOperation(id: number): Promise<void>;
    addOperation(operation: CreateOperation): Promise<Operation>;
    
}