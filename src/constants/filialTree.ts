interface TreeNode {
  id: string
  label: string
  children: TreeNode[]
}

export interface FlatNode {
  id: string
  label: string
  level: number
  hasChildren: boolean
  parentId: string | null
}

const node = (id: string, label: string, children: TreeNode[] = []): TreeNode => ({ id, label, children })

function city(alias: string): string {
  const part = alias.split(' - ').slice(1).join(' - ')
  return part
    ? part
        .replace('RIBEIRAO PRETO', 'Ribeirão Preto')
        .replace('SAO CARLOS', 'São Carlos')
        .replace('SERTAOZINHO', 'Sertãozinho')
        .replace('ARARAQUARA', 'Araraquara')
        .replace('PIRACICABA', 'Piracicaba')
        .replace('JABOTICABAL', 'Jaboticabal')
        .replace('HORTOLANDIA', 'Hortolândia')
        .replace('INDAIATUBA', 'Indaiatuba')
        .replace('CAMPINAS', 'Campinas')
        .replace('SUMARE', 'Sumaré')
        .replace('ARARAS', 'Araras')
        .replace('AMERICANA', 'Americana')
        .replace('LIMEIRA', 'Limeira')
        .replace('FRANCA', 'Franca')
        .replace('BEBEDOURO', 'Bebedouro')
        .replace('BARRETOS', 'Barretos')
        .replace('RIO CLARO', 'Rio Claro')
        .replace('MONTE ALTO', 'Monte Alto')
        .replace('MATAO', 'Matão')
        .replace("SANTA BARBARA D'OESTE", "Santa Bárbara d'Oeste")
        .replace('MOGI GUACU', 'Mogi Guaçu')
        .replace('LEME', 'Leme')
        .replace('JARDINOPOLIS', 'Jardinópolis')
        .replace('CORDEIROPOLIS', 'Cordeirópolis')
    : alias
}

function pad(n: number): string {
  return String(n).padStart(4, '0')
}

const SVG_STORES: TreeNode[] = [
  [1,'SERTAOZINHO'],[2,'SERTAOZINHO'],[3,'SERTAOZINHO'],[4,'SERTAOZINHO'],[5,'SERTAOZINHO'],
  [6,'RIBEIRAO PRETO'],[7,'JARDINOPOLIS'],[8,'RIBEIRAO PRETO'],[9,'RIBEIRAO PRETO'],[10,'RIBEIRAO PRETO'],
  [11,'FRANCA'],[12,'FRANCA'],[13,'RIBEIRAO PRETO'],[14,'FRANCA'],[15,'BARRETOS'],
  [16,'RIBEIRAO PRETO'],[17,'RIBEIRAO PRETO'],[18,'BEBEDOURO'],[19,'BARRETOS'],[20,'RIBEIRAO PRETO'],
  [21,'BEBEDOURO'],[22,'ARARAQUARA'],[23,'MONTE ALTO'],[24,'MATAO'],[25,'RIBEIRAO PRETO'],
  [26,'RIBEIRAO PRETO'],[27,'JABOTICABAL'],[28,'RIBEIRAO PRETO'],[29,'SAO CARLOS'],[30,'ARARAQUARA'],
  [31,'JABOTICABAL'],[32,'FRANCA'],[33,'SAO CARLOS'],[34,'BARRETOS'],[35,'SAO CARLOS'],
  [36,'RIO CLARO'],[37,'RIBEIRAO PRETO'],[38,'PIRACICABA'],[39,'SUMARE'],[40,'LIMEIRA'],
  [41,'ARARAS'],[42,'ARARAQUARA'],[43,'CAMPINAS'],[44,'CAMPINAS'],[45,'RIO CLARO'],
  [46,'RIO CLARO'],[47,'RIBEIRAO PRETO'],[48,'LIMEIRA'],[49,'ARARAQUARA'],[50,'FRANCA'],
  [51,'PIRACICABA'],[52,'LEME'],[53,'CAMPINAS'],[54,'CAMPINAS'],[55,'HORTOLANDIA'],
  [56,'SUMARE'],[57,'AMERICANA'],[58,'SUMARE'],[59,'CAMPINAS'],[60,'SERTAOZINHO'],
  [61,'CAMPINAS'],[62,'RIBEIRAO PRETO'],[63,'INDAIATUBA'],[65,'CAMPINAS'],
].map(([n, c]) => node(`SVG${pad(n as number)}`, `SVG${pad(n as number)} · ${city(c as string)}`))

const PLT_STORES: TreeNode[] = [
  [1,'RIO CLARO'],[2,'ARARAQUARA'],[3,'BARRETOS'],[4,'FRANCA'],[5,'RIBEIRAO PRETO'],
  [6,'CAMPINAS'],[7,'RIBEIRAO PRETO'],[8,'MOGI GUACU'],[9,'SERTAOZINHO'],[10,"SANTA BARBARA D'OESTE"],
  [11,'MOGI GUACU'],[12,'LIMEIRA'],[13,'SAO CARLOS'],[14,'INDAIATUBA'],[15,'ARARAS'],
].map(([n, c]) => node(`PLT${pad(n as number)}`, `PLT${pad(n as number)} · ${city(c as string)}`))

const PRT_STORES: TreeNode[] = [
  [1,'SERTAOZINHO'],[2,'SERTAOZINHO'],[3,'RIBEIRAO PRETO'],
].map(([n, c]) => node(`PRT${pad(n as number)}`, `PRT${pad(n as number)} · ${city(c as string)}`))

const CDS_STORES: TreeNode[] = [
  node('CDM0001', 'CDM0001 · Sertãozinho'),
  node('CDS0001', 'CDS0001 · Araras (SVG)'),
  node('CDS0002', 'CDS0002 · Ribeirão Preto (SVG)'),
  node('CDS0003', 'CDS0003 · Ribeirão Preto (SVG/FLV)'),
  node('CDS0004', 'CDS0004 · Ribeirão Preto (ATC)'),
  node('CDS0005', 'CDS0005 · Araras (ATC)'),
  node('CDS0006', 'CDS0006 · Ribeirão Preto (Suprimentos)'),
  node('CDS0007', 'CDS0007 · Cordeirópolis (SVG)'),
  node('CDS0008', 'CDS0008 · Cordeirópolis (PLT)'),
]

const ADM_STORES: TreeNode[] = [
  node('ADM0001', 'ADM0001 · Sertãozinho'),
  node('ADM0002', 'ADM0002 · Sertãozinho'),
]

const APS_STORES: TreeNode[] = [
  [0,'SERTAOZINHO'],[1,'SERTAOZINHO'],[2,'RIBEIRAO PRETO'],[3,'RIBEIRAO PRETO'],
  [4,'RIBEIRAO PRETO'],[5,'FRANCA'],[6,'RIBEIRAO PRETO'],[7,'BARRETOS'],
].map(([n, c]) => node(`APS${pad(n as number)}`, `APS${pad(n as number)} · ${city(c as string)}`))

export const FILIAL_TREE: TreeNode = node('All BU', 'All BU', [
  node('01 - SVG', '01 - SVG', [
    node('TOTAL SVG', 'TOTAL SVG', SVG_STORES),
    node('TOTAL PLT', 'TOTAL PLT', PLT_STORES),
    node('TOTAL PRT', 'TOTAL PRT', PRT_STORES),
    node('TOTAL CDS', 'TOTAL CDS', CDS_STORES),
    node('TOTAL ADM', 'TOTAL ADM', ADM_STORES),
  ]),
  node('02 - APS', '02 - APS', [
    node('TOTAL APS', 'TOTAL APS', APS_STORES),
  ]),
  node('TOTAL CDM', 'TOTAL CDM', []),
  node('TOTAL PEP', 'TOTAL PEP', []),
  node('TOTAL SEP', 'TOTAL SEP', []),
  node('Total ACS', 'Total ACS', [node('ACS0001', 'ACS0001')]),
  node('000', '000', [node('0000000', '0000000')]),
])

function flattenTree(n: TreeNode, level = 0, parentId: string | null = null): FlatNode[] {
  const self: FlatNode = { id: n.id, label: n.label, level, hasChildren: n.children.length > 0, parentId }
  return [self, ...n.children.flatMap((c) => flattenTree(c, level + 1, n.id))]
}

export const FLAT_TREE: FlatNode[] = flattenTree(FILIAL_TREE)

export const DEFAULT_EXPANDED: Set<string> = new Set(
  FLAT_TREE.filter((n) => n.level < 2 && n.hasChildren).map((n) => n.id)
)
