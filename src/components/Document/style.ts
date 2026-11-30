import { StyleSheet } from '@react-pdf/renderer';

const MARGIN = "12mm";

export const COLORS = {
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

export const style = StyleSheet.create({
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