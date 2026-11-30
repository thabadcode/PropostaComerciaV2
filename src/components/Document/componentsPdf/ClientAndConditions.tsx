import { Text, View } from "@react-pdf/renderer";
import type { MainFormState } from "../../../core/hooks/useMainForm";
import { PROVIDER_INFO } from "../../../core/constants/providerInfo";
import { formatter } from "../../../core/utils/formatter";
import { COLORS, style } from "../style";

export default function ClientAndConditionsPdf({
    mainForm, date}: {mainForm: MainFormState, date: Date
}){
    return (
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
    );
}