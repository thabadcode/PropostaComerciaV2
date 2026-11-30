import { Text, View } from '@react-pdf/renderer';
import { PROVIDER_INFO } from '../../../core/constants/providerInfo';
import { EMAIL, PHONE } from '../icons';
import { COLORS, style } from '../style';

export default function RepresentativePdf() {
    return (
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
    );
}