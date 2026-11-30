import { Document, Font, Page, Text, View, StyleSheet, Image, Link, Svg, Path, Rect } from '@react-pdf/renderer';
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
    const address = PROVIDER_INFO.company.address;
    const companyAddress = `${address.landmark} - ${address.street}, ${address.kilometer} - ${address.city} - ${address.state}`;
    const companySite = PROVIDER_INFO.company.urlSite;
    return (
        <Document>
             <Page size="A4" style={style.page}>
                <View fixed style={style.header}>
                    <Image
                        src={logo}
                        style={{height: "27mm", width: "40mm"}}
                    />

                    <View
                        style={{width: "100mm", gap: "1mm"}}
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

                    <View style={style.table.container}>
                        <View style={style.table.header}>
                            <Text style={style.table.cell.colItem}>ITEM</Text>
                            <Text style={style.table.cell.colDescription}>DESCRIÇÃO</Text>
                            <Text style={style.table.cell.colUnity}>UNID.</Text>
                            <Text style={style.table.cell.colQuantity}>QUANT.</Text>
                            <Text style={style.table.cell.colValueUnity}>VALOR UNIT.</Text>
                            <Text style={style.table.cell.colSubtotal}>SUBTOTAL</Text>
                        </View>
                        
                        {products.products.length === 0 ? (
                            <Text style={[style.table.oddRow, {padding: "2mm", textAlign: "center"}]}>Nenhum item adicionado</Text>
                        ): products.products.map((p, i) => (
                            <View style={(i + 1) % 2 === 1 ? style.table.oddRow : style.table.evenRow}>
                                <Text style={style.table.cell.colItem}>1.{i + 1}</Text>
                                <Text style={style.table.cell.colDescription}>{products.getFormated(p)}</Text>
                                <Text style={style.table.cell.colUnity}>{p.unit}</Text>
                                <Text style={style.table.cell.colQuantity}>{formatter.quantity(p.quantity)}</Text>
                                <Text style={style.table.cell.colValueUnity}>{formatter.money(p.price)}</Text>
                                <Text style={style.table.cell.colSubtotal}>{formatter.money(products.getSubtotal(p))}</Text>
                            </View>
                        ))}

                        <View style={style.table.total}>
                            <Text
                                style={{fontSize: 10}}
                            >VALOR TOTAL DA PROPOSTA</Text>
                            <Text 
                                style={{fontSize: 13, fontWeight: "bold"}}
                            >{formatter.money(products.getTotal())}</Text>
                        </View>
                    </View>
                    
                    <View style={style.representative.container}>
                        <View style={style.representative.data}>
                            <Text style={style.representative.title}>Atenciosamente,</Text>

                            <View style={{paddingTop: "7mm", borderBottom: `0.5mm solid ${COLORS.inkOnBody}`}}/>

                            <Text style={{fontWeight: "bold"}}>{PROVIDER_INFO.representative.name}</Text>
                            <Text style={{fontSize: 11, color: COLORS.inkMuted}}>{PROVIDER_INFO.representative.creaNumber}</Text>
                            <Text style={{fontSize: 11, color: COLORS.inkMuted}}>{PROVIDER_INFO.representative.department}</Text>
                        </View>

                        <View style={style.representative.contact}>
                            <Text style={style.representative.title}>Contato</Text>
                            <View style={style.representative.item}>
                                {PHONE}
                                <Text>{PROVIDER_INFO.representative.tel.number} ({PROVIDER_INFO.representative.tel.operator})</Text>
                            </View>

                            <View style={style.representative.item}>
                                {EMAIL}
                                <Text>{PROVIDER_INFO.representative.email}</Text>
                            </View>
                        </View>
                    </View>

                    <Image src={bg} style={style.bgImage}/>
                </View>

                <View fixed style={style.footer}>
                    <View style={{flexDirection: "row", alignItems: "center", gap: "2mm"}}>
                        {MAP_PIN}
                        <Link style={style.link} src={address.urlLocation}>{companyAddress}</Link>
                    </View>
                    
                    <View style={{flexDirection: "row", alignItems: "center", gap: "2mm"}}>
                        <Image
                            src={logo}
                            style={{height: "5mm", width: "7mm"}}
                        />
                        <Link style={style.link} src={`https://${companySite}/`}>{companySite}</Link>
                    </View>
                    
                </View>
             </Page>
        </Document>
    );
}

const PIN_PATH =
  'M12 21s-6-5.355-6-10a6 6 0 0 1 12 0c0 4.645-6 10-6 10Zm0-7a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z';

const MAP_PIN = (
    <Svg width={20} height={20} viewBox="0 0 24 24">
        <Path
        d={PIN_PATH}
        fill="none"
        stroke='#FFFFFF'
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        />
    </Svg>
);

const PHONE_PATH =
    'M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384';

const PHONE = (
    <Svg width={15} height={15} viewBox="0 0 24 24">
        <Path
            d={PHONE_PATH}
            fill="none"
            stroke="#000000"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

const EMAIL_PATH =
    'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7';

const EMAIL = (
    <Svg width={15} height={15} viewBox="0 0 24 24">
        <Path
            d={EMAIL_PATH}
            fill="none"
            stroke="#000000"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <Path
            d="M4 4 H20 Q22 4 22 6 V18 Q22 20 20 20 H4 Q2 20 2 18 V6 Q2 4 4 4 Z"
            fill="none"
            stroke="#000000"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </Svg>
);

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
    table: {
        container: { flex: 1 },
        header: {
            flexDirection: "row" as const,
            alignItems: "center" as const,
            fontSize: 10,
            fontWeight: "bold",
            color: COLORS.inkOnDark,
            backgroundColor: COLORS.bgStrong
        },
        cell: {
            colItem: {
                width: "15mm",
                padding: "2mm",
                textAlign: 'center' as const
            },
            colDescription: {
                flex: 1,
                padding: "2mm",
                textAlign: 'left' as const
            },
            colUnity: {
                width: "15mm",
                padding: "2mm",
                textAlign: 'center' as const
            },
            colQuantity: {
                width: "20mm",
                padding: "2mm",
                textAlign: 'right' as const
            },
            colValueUnity: {
                width: "28mm",
                padding: "2mm",
                textAlign: 'right' as const
            },
            colSubtotal: {
                width: "27mm",
                padding: "2mm",
                textAlign: 'right' as const
            }
        },
        oddRow: {
            flexDirection: "row" as const,
            alignItems: "center" as const,
            fontSize: 8,
            backgroundColor: COLORS.bg,
            borderBottom: `0.5mm solid ${COLORS.line}`
        },
        evenRow: {
            flexDirection: "row" as const,
            alignItems: "center" as const,
            fontSize: 8,
            backgroundColor: COLORS.bgStripe,
            borderBottom: `0.5mm solid ${COLORS.line}`
        },
        total: {
            marginTop: "3mm",
            marginLeft: "auto",
            flexDirection: "row" as const,
            alignItems: "center" as const,
            padding: "5mm",
            gap: "3mm",
            backgroundColor: COLORS.colorBrand
        }
    },
    representative: {
        container: {
            flexDirection: "row" as const,
            justifyContent: "space-between" as const,
            alignItems: "flex-end" as const,
            color: COLORS.inkOnBody
        },
        title: {
            fontSize: 11,
            fontWeight: "bold",
            color: COLORS.inkMuted
        },
        data: {
            gap: "1mm",
        },
        contact : {
            gap: "1mm",
            alignItems: "flex-end" as const,
        },
        item: {
            flexDirection: "row" as const,
            alignItems: "center" as const,
            gap: "1mm",
            fontSize: 11
        }
    },
    bgImage: {
        paddingVertical: "1mm",
        borderTop: `1mm solid ${COLORS.colorBrand}`,
        borderBottom: `1mm solid ${COLORS.colorBrand}`
    },
    footer: {
        paddingHorizontal: MARGIN,
        paddingVertical: "3mm",
        flexDirection: "row",
        justifyContent: "space-between",
        borderTop: `1mm solid ${COLORS.colorBrand}`,
        backgroundColor: COLORS.bgStrong,
        color: COLORS.inkOnDark
    },
    link: {
        fontSize: 9,
        color: COLORS.inkOnDark,
        textDecoration: "none"
    }
});