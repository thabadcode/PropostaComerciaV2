import { Link, View, Image } from '@react-pdf/renderer';
import logo from "../../../assets/logo.png";
import { PROVIDER_INFO } from '../../../core/constants/providerInfo';
import { MAP_PIN } from '../icons';
import { style } from '../style';

export default function FooterPdf() {
    const address = PROVIDER_INFO.company.address;
    const companyAddress = `${address.landmark} - ${address.street}, ${address.kilometer} - ${address.city} - ${address.state}`;
    const companySite = PROVIDER_INFO.company.urlSite;
    return (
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
    );
}