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

                    <TablePdf products={products}/>
                    
                    <RepresentativePdf/>

                    <Image src={bg} style={style.bgImage}/>
                </View>

                <FooterPdf/>
             </Page>
        </Document>
    );
}