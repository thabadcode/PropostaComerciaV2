import { Document, Font, Page, Text, View, Image, Link} from '@react-pdf/renderer';
import { COLORS, style } from './style';
import { EMAIL, MAP_PIN, PHONE } from './icons';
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
                            <View key={p.id} style={(i + 1) % 2 === 1 ? style.table.oddRow : style.table.evenRow}>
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