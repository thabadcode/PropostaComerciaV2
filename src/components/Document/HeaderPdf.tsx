import { Text, View, Image } from '@react-pdf/renderer';
import type { MainFormState } from '../../core/hooks/useMainForm';
import logo from "../../assets/logo.png";
import { PROVIDER_INFO } from '../../core/constants/providerInfo';
import { formatter } from '../../core/utils/formatter';
import { COLORS, style } from './style';

export default function HeaderPdf({mainForm}: {mainForm: MainFormState}) {
    const date = formatter.parseDate(mainForm.date.value);
    return (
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
    );
}