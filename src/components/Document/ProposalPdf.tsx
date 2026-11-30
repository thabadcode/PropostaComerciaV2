import { Document, Font, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import logo from "../../assets/logo.png";
import bg from "../../assets/bg_pdf.jpg";
import { PROVIDER_INFO } from '../../core/constants/providerInfo';
import type { MainFormState } from '../../core/hooks/useMainForm';
import type { ProductsState } from '../../core/hooks/useProducts';
import { formatter } from '../../core/utils/formatter';


Font.registerHyphenationCallback((word) => [word]);

export function ProposalPdf({
    mainForm,
    products
}: {
    mainForm: MainFormState;
    products: ProductsState;
}) {
    const date = formatter.parseDate(mainForm.date.value);
    return (
        <Document>
             <Page size="A4" style={style.page}>
                <View fixed style={style.header}>
                    <Image
                        src={logo}
                        style={{height: "27mm", width: "40mm"}}
                    />

                    <View
                        style={{width: "100mm", gap: "2mm"}}
                    >
                        <Text
                            style={{fontSize: 18, fontWeight: "bold"}}
                        >{PROVIDER_INFO.company.name}</Text>

                        <Text
                            style={{fontSize: 10, fontWeight: "bold", color: COLORS.colorBrand}}
                        >{PROVIDER_INFO.company.slogan}</Text>

                        <Text
                            style={{fontSize: 10}}
                        >CNPJ: {PROVIDER_INFO.company.cnpj} • I.E:{" "}
                            {PROVIDER_INFO.company.ie}</Text>
                    </View>

                    <View
                        style={{justifyContent: "center", alignItems: "flex-end"}}
                    >
                        <Text
                            style={{fontSize: 12, fontWeight: "bold"}}
                        >PROPOSTA COMERCIAL</Text>

                        <Text
                            style={{fontSize: 25, fontWeight: "bold", color: COLORS.colorBrand}}
                        >{formatter.proposalNumber(mainForm.proposalNumber.value)}/
                            {date.getFullYear()}</Text>

                        <Text
                            style={{fontSize: 7}}
                        >{PROVIDER_INFO.company.address.city},{" "}
                            {formatter.longDate(date)}</Text>
                    </View>
                </View>
             </Page>
        </Document>
    );
}

const MARGIN = "12mm";

const COLORS = {
    bg: "#ffffff",
    bgStrong: "#000000" ,
    bgMuted: "#f5f5f0",
    bgStripe: "#fafaf5",
    colorBrand: "#FFD700",
    inkOnDark: "#ffffff",
    inkOnBody: "#000000",
    inkMuted: "#6e6e69",
    line: "#d9d9d1"
} as const;

const style = StyleSheet.create({
    page: {
        backgroundColor: COLORS.bg,
    },
    header: {
        backgroundColor: COLORS.bgStrong,
        color: COLORS.inkOnDark,
        paddingHorizontal: MARGIN,
        justifyContent: "center",
        flexDirection: "row",
        paddingVertical: "3mm",
        gap: "5mm",
        borderBottom: `1mm solid ${COLORS.colorBrand}`
    },
    body: {
        margin: `5mm ${MARGIN}`,
        flex: 1,
        gap: "5mm"
    }
});