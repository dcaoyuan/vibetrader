import type { Kline } from "./Kline";
import type { TVar } from "../timeseris/TVar";
import type { IProvider, ISymbolInfo } from "pinets";

export class TSerProvider implements IProvider {
    private readonly kvar: TVar<Kline>;

    constructor(kvar: TVar<Kline>) {
        this.kvar = kvar;
    }

    configure(_config: unknown): void {

    }

    getSymbolInfo(tickerId: string): Promise<ISymbolInfo> {
        const syminfo = {
            current_contract: "",
            description: "",
            isin: "",
            main_tickerid: "",
            prefix: "",
            root: "",
            ticker: tickerId,
            tickerid: tickerId,
            type: "",
            basecurrency: "",
            country: "",
            currency: "",
            timezone: "",
            employees: 0,
            industry: "",
            sector: "",
            shareholders: 0,
            shares_outstanding_float: 0,
            shares_outstanding_total: 0,
            expiration_date: 0,
            session: "",
            volumetype: "",
            mincontract: 0,
            minmove: 0,
            mintick: 0,
            pointvalue: 0,
            pricescale: 0,
            recommendations_buy: 0,
            recommendations_buy_strong: 0,
            recommendations_date: 0,
            recommendations_hold: 0,
            recommendations_sell: 0,
            recommendations_sell_strong: 0,
            recommendations_total: 0,
            target_price_average: 0,
            target_price_date: 0,
            target_price_estimates: 0,
            target_price_high: 0,
            target_price_low: 0,
            target_price_median: 0
        }

        return Promise.resolve(syminfo)
    }

    async getMarketData(
        _tickerId: string,
        _timeframe: string,
        _limit?: number,
        sDate?: number,
        eDate?: number
    ): Promise<Kline[]> {
        const vals = this.kvar.values();
        const size = vals.size();
        if (size === 0) {
            return [];
        }

        // Fast O(1)-tail path for PineTS.updateTail(context), which passes sDate = lastCandle.openTime
        if (sDate !== undefined && Number.isFinite(sDate)) {
            let startIdx = size;
            for (let i = size - 1; i >= 0; i--) {
                const k = vals.get(i);
                if (!k) continue;
                if (k.openTime < sDate) {
                    break;
                }
                startIdx = i;
            }
            if (startIdx >= size) {
                return [];
            }
            const tail: Kline[] = [];
            for (let i = startIdx; i < size; i++) {
                const k = vals.get(i);
                if (!k) continue;
                if (eDate !== undefined && Number.isFinite(eDate) && k.openTime > eDate) {
                    break;
                }
                tail.push(k);
            }
            return tail;
        }

        return this.kvar.toArray();
    }
}
