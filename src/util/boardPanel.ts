import { OrdemHomeDto } from "../model/commum/ordemHomeDto"
import { IBaseDto } from "../model/pi/baseDto"

export const getOrderDto = <TView extends IBaseDto<TKey>, TKey> (
  startIndex: number,
  endIndex: number,
  item: TView,
  list: TView[],
  top: number
) : OrdemHomeDto<TKey>[] => {
  const dto: OrdemHomeDto<TKey>[] = endIndex === 0 ? [{ key : item.id, ordemHome: 1 }] : []
  let newOrder = dto.length + 1
  for(let i = 0; i < (endIndex === 0 ? top - 1 : top); i++) {
    if (newOrder > top) {
      break
    }
    if (i === endIndex) {
      dto.push({ key : item.id, ordemHome: newOrder++ })
      if (newOrder <= top) {
        dto.push({ key : list[endIndex].key, ordemHome: newOrder++ })
      }
    } else if (i < list.length && i !== startIndex) {
      dto.push({ key: list[i].id, ordemHome: newOrder++ })
    } else if (i + 1 < list.length && i === startIndex) {
      dto.push({ key: list[i + 1].id, ordemHome: newOrder++ })
    }
  }
  return dto
}
