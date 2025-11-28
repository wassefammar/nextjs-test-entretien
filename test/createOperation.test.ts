import { createOperation } from "../lib/actions/createOperation";
import { sharedMemory } from "../lib/adapters/memory/SharedMemory";
import { describe, expect, it } from "vitest";

describe('create operation', ()=>{
        it("should create a new operation", async () => {
        const newOperation = { commercialName: "Operation teta",
                        companyId: 1,
                        deliveryDate: new Date("2031-07-01"),
                        address: "123 Main St, Cityville",
                        availableLots: 20,
                        totalArea: 1800,
                        estimatedCost: 600000,
                        picture: "op_1.jpg"
                    };
        const expectedOperation = {
            ...newOperation,
            id: 8,
            reservedLots: 0
        }

        const result = await createOperation(newOperation);

        expect(result).toEqual(expectedOperation);

        expect(sharedMemory.operations).toContainEqual(expectedOperation);
    });

    it("should throw an error if the company doesn't exist", async () => {
        const newOperation = { commercialName: "Operation Alpha",
                        companyId: 5,
                        deliveryDate: new Date("2034-07-01"),
                        address: "123 Main St, Cityville",
                        availableLots: 20,
                        totalArea: 1800,
                        estimatedCost: 600000,
                        picture: "op_1.jpg"
                    };

        await expect(createOperation(newOperation))
            .rejects
            .toThrow("La société rattachée n’existe pas");
    });

    it("should throw an error if the operation commercialeName already exists and have the deliveryDate +/- 10", async () => {
        const newOperation = { commercialName: "Operation Alpha",
                        companyId: 1,
                        deliveryDate: new Date("2025-07-01"),
                        address: "123 Main St, Cityville",
                        availableLots: 20,
                        totalArea: 1800,
                        estimatedCost: 600000,
                        picture: "op_1.jpg"
                    };

        await expect( createOperation(newOperation))
            .rejects
            .toThrow("Une opération portant le même nom existe déjà");
    });

    it("should throw an error if the operation commercialName have more than 24 caracteres", async () => {
        const newOperation = { commercialName: "Operation Alphammmmmmmmmmmmmmmmmm",
                        companyId: 1,
                        deliveryDate: new Date("2034-07-01"),
                        address: "123 Main St, Cityville",
                        availableLots: 20,
                        totalArea: 1800,
                        estimatedCost: 600000,
                        picture: "op_1.jpg"
                    };
        
        await expect(createOperation(newOperation))
            .rejects
            .toThrow("Le nom d’une opération ne doit pas dépasser 24 caractères");
    });
})
