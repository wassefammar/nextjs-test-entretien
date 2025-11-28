import { CreateOperation, Operation } from "../../models/operation";
import { IOperationRepository } from "../../repositories/OperationRepository";
import { sharedMemory } from "./SharedMemory";

export class MemoryOperationRepository implements IOperationRepository {
    async addOperation(operation: CreateOperation): Promise<Operation> {
        const newOperation: Operation = {
            ...operation,
            id: sharedMemory.operations.length + 1,
            reservedLots: 0,
        };

        sharedMemory.operations.push(newOperation);

        return newOperation;
    }

    async readOperations(): Promise<Operation[]> {
        return sharedMemory.operations;
    }

    async deleteOperation(id: number): Promise<void> {
        const operation = sharedMemory.operations.find((operation) => operation.id === id);
        if (!operation) {
            throw new Error("Operation not found");
        }
        sharedMemory.operations = sharedMemory.operations.filter((operation) => operation.id !== id);
    }

}