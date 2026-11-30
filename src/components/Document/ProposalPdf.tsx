<<<<<<< HEAD
import { Document, Font, Page, Text, View, Image} from '@react-pdf/renderer';
import ClientAndConditionsPdf from './componentsPdf/ClientAndConditions';
import FooterPdf from './componentsPdf/FooterPdf';
import HeaderPdf from './componentsPdf/HeaderPdf';
import RepresentativePdf from './componentsPdf/RepresentativePdf';
import TablePdf from './componentsPdf/TablePdf';
import bg from "../../assets/bg_pdf.jpg";
import { PROVIDER_INFO } from '../../core/constants/providerInfo';
import type { MainFormState } from '../../core/hooks/useMainForm';
import type { ProductsState } from '../../core/hooks/useProducts';
import { formatter } from '../../core/utils/formatter';
import { style } from './style';
=======
import { Document, Font, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import logo from "../../assets/logo.png";
import bg from "../../assets/bg_pdf.jpg";
import { PROVIDER_INFO } from '../../core/constants/providerInfo';
import { formatter } from '../../core/utils/formatter';
import type { MainFormState } from '../../core/hooks/useMainForm';
import type { ProductsState } from '../../core/hooks/useProducts';
>>>>>>> 2adc068c9eeb7ddf6a935237af5ffaa3bd62062c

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
<<<<<<< HEAD
                <HeaderPdf mainForm={mainForm} date={date}/>

                <View style={style.body}>
                    <ClientAndConditionsPdf mainForm={mainForm} date={date}/>

                    <Text style={{fontSize: 12}}>{PROVIDER_INFO.proposal.instruction}</Text>

                    <TablePdf products={products}/>
                    
                    <RepresentativePdf/>

                    <Image src={bg} style={style.bgImage}/>
                </View>

                <FooterPdf/>
             </Page>
        </Document>
    );
}
=======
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

                <View style={style.body}>
                    <View style={style.infoRow}>
                        <View style={[style.infoCard, {width: "130mm"}]}>
                            <Text
                                style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                            >CLIENTE</Text>

                            <Text style={{fontSize: 12,  fontWeight: "bold"}}>{mainForm.companyName.value}</Text>
                            
                            {mainForm.cnpj.value &&
                                <View style={style.infoItem}>
                                    <Text
                                        style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                                    >CNPJ.:</Text>

                                    <Text style={{fontSize: 10}}>{formatter.cnpj(mainForm.cnpj.value)}</Text>
                                </View>
                            }

                            {mainForm.representative.value &&
                                <View style={style.infoItem}>
                                    <Text
                                        style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                                    >A/C.:</Text>

                                    <Text style={{fontSize: 10}}>{mainForm.representative.value}</Text>
                                </View>
                            }

                            {mainForm.observations.value &&
                                <View style={style.infoItem}>
                                    <Text
                                        style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                                    >Obs.:</Text>

                                    <Text style={{fontSize: 10}}>{mainForm.observations.value}</Text>
                                </View>
                            }

                        </View>

                        <View style={[style.infoCard, {width: "70mm"}]}>
                            <Text
                                style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                            >CONDIÇÕES DA PROPOSTA</Text>

                            <View style={style.infoItem}>
                                <Text
                                    style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                                >Data:</Text>

                                <Text style={{fontSize: 10}}>{formatter.shortDate(date)}</Text>
                            </View>

                            <View style={style.infoItem}>
                                <Text
                                    style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                                >Validade:</Text>

                                <Text style={{fontSize: 10}}>{PROVIDER_INFO.proposal.validityDays} dias</Text>
                            </View>

                            <View style={style.infoItem}>
                                <Text
                                    style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                                >Pagamento:</Text>

                                <Text style={{fontSize: 10}}>{mainForm.paymentCondition.value}</Text>
                            </View>

                            {mainForm.showPS.value &&
                                <View style={style.infoItem}>
                                    <Text
                                        style={{fontSize: 10, fontWeight: "bold", color: COLORS.inkMuted}}
                                    >Ps:</Text>

                                    <Text style={{fontSize: 10}}>Produto retirado "in loco"</Text>
                                </View>
                            }
                        </View>
                    </View>

                    <Text style={{fontSize: 12}}>{PROVIDER_INFO.proposal.instruction}</Text>

                </View>

                <View style={style.footer}>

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
    },
    infoRow: {
        justifyContent: "center",
        flexDirection: "row",
        gap: "3mm"
    },
    infoCard: {
        padding: "3mm",
        backgroundColor: COLORS.bgMuted,
        borderLeft: `1mm solid ${COLORS.colorBrand}`,
        gap: "2mm"
    },
    infoItem: {
        width: "100%",
        justifyContent: "space-between",
        flexDirection: "row"
    },

    footer: {
        paddingHorizontal: MARGIN,
        flexDirection: "row",
        justifyContent: "space-between",
        borderTop: `1mm solid ${COLORS.colorBrand}`,
        backgroundColor: COLORS.bgStrong,
        color: COLORS.inkOnDark
    }
});
>>>>>>> 2adc068c9eeb7ddf6a935237af5ffaa3bd62062c
