import { Text, View } from "@react-pdf/renderer";
import type { ProductsState } from "../../../core/hooks/useProducts";
import { formatter } from "../../../core/utils/formatter";
import { style } from "../style";

export default function TablePdf({products}: {products: ProductsState}) {
    return (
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
    );
}