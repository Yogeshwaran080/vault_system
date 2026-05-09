import {formatUnits,parseUnits} from "viem";

export const formatToken = (value:bigint,decimals=18) => formatUnits(value,decimals);
export const parseToken = (value:string,decimals=18) => parseUnits(value,decimals);

