import { Document, Font, Page, Text, View, Image} from '@react-pdf/renderer';
import HeaderPdf from './HeaderPdf';
import FooterPdf from './FooterPdf';
import RepresentativePdf from './RepresentativePdf';
import ClientAndConditionsPdf from './ClientAndConditions';
import { style } from './style';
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
                <HeaderPdf mainForm={mainForm} date={date}/>

                <View style={style.body}>
                    <ClientAndConditionsPdf mainForm={mainForm} date={date}/>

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
                    
                    <RepresentativePdf/>

                    <Image src={bg} style={style.bgImage}/>
                </View>

                <FooterPdf/>
             </Page>
        </Document>
    );
}