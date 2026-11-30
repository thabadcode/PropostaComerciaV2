import { pdf } from "@react-pdf/renderer";
import { ProposalPdf } from "../../components/Document/ProposalPdf";
import type { MainFormState } from "../hooks/useMainForm";
import type { ProductsState } from "../hooks/useProducts";

export async function generatePdf(
    mainForm: MainFormState,
    products: ProductsState
): Promise<boolean> {
    try {
        const blob = await pdf(<ProposalPdf mainForm={mainForm} products={products}/>).toBlob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${document.title}.pdf`;
        a.click();

        setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);

        return true;
    } catch (error) {
        console.error("Ocorreu um erro ao tentar gerar o PDF. Usando recurso alternativo para gerar", error);
        return false;
    }
}