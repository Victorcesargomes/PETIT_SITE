import { getPayload } from 'payload'
import config from '@payload-config'

async function seed() {
  const payload = await getPayload({ config })
  console.log('🌱 Iniciando seed do banco de dados...\n')

  // ===== Admin User =====
  console.log('👤 Criando usuário admin...')
  try {
    await payload.create({
      collection: 'users',
      data: {
        name: 'Administrador PetitCrochet',
        email: 'admin@petitcrochet.com.br',
        password: 'PetitCrochet@2025',
        role: 'admin',
      },
    })
    console.log('✅ Admin criado: admin@petitcrochet.com.br / PetitCrochet@2025\n')
  } catch {
    console.log('⚠️  Admin já existe, pulando...\n')
  }

  // ===== Categories =====
  console.log('📁 Criando categorias...')
  const categories: Record<string, string> = {}

  const categoriesData = [
    { name: 'Tops & Croppers', slug: 'tops-croppers', description: 'Tops e croppers em crochê artesanal.' },
    { name: 'Vestidos & Saias', slug: 'vestidos-saias', description: 'Vestidos e saias em crochê artesanal.' },
    { name: 'Conjuntos', slug: 'conjuntos', description: 'Conjuntos coordenados em crochê.' },
    { name: 'Acessórios', slug: 'acessorios', description: 'Acessórios e complementos em crochê.' },
  ]

  for (const cat of categoriesData) {
    try {
      const created = await payload.create({ collection: 'categories', data: cat })
      categories[cat.slug] = String(created.id)
      console.log(`  ✅ ${cat.name}`)
    } catch {
      const existing = await payload.find({ collection: 'categories', where: { slug: { equals: cat.slug } } })
      if (existing.docs[0]) categories[cat.slug] = String(existing.docs[0].id)
      console.log(`  ⚠️  ${cat.name} (já existe)`)
    }
  }

  // ===== Collections =====
  console.log('\n🎨 Criando coleções...')
  const cols: Record<string, string> = {}

  const collectionsData = [
    {
      name: 'Essência',
      slug: 'essencia',
      description: 'A pureza das formas, a leveza do toque. Uma coleção sobre o essencial — peças que existem sem exagero, com intenção.',
      season: 'Verão 2025',
      featuredInHome: true,
      active: true,
      displayOrder: 1,
    },
    {
      name: 'Brisa',
      slug: 'brisa',
      description: 'Inspirada no vento suave que toca a pele. Peças fluidas, leves, que dançam com o movimento do corpo.',
      season: 'Primavera 2025',
      featuredInHome: true,
      active: true,
      displayOrder: 2,
    },
    {
      name: 'Serena',
      slug: 'serena',
      description: 'Tons quentes, texturas ricas. Uma coleção de conforto e sofisticação, inspirada na calma de um entardecer.',
      season: 'Outono 2024',
      featuredInHome: true,
      active: true,
      displayOrder: 3,
    },
  ]

  for (const col of collectionsData) {
    try {
      const created = await payload.create({ collection: 'collections', data: col })
      cols[col.slug] = String(created.id)
      console.log(`  ✅ ${col.name}`)
    } catch {
      const existing = await payload.find({ collection: 'collections', where: { slug: { equals: col.slug } } })
      if (existing.docs[0]) cols[col.slug] = String(existing.docs[0].id)
      console.log(`  ⚠️  ${col.name} (já existe)`)
    }
  }

  // ===== Products =====
  console.log('\n👗 Criando produtos...')

  const productsData = [
    {
      name: 'Top Aura',
      slug: 'top-aura',
      sku: 'PC-TOP-001',
      shortDescription: 'Top cropped em crochê fino com detalhes na alça. Exclusivo, delicado e versátil para diversas ocasiões.',
      status: 'available' as const,
      stockQuantity: 4,
      minimumStock: 2,
      category: categories['tops-croppers'],
      collection: cols['essencia'],
      productType: 'both',
      featured: true,
      active: true,
      displayOrder: 1,
      availableColors: [
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
        { colorName: 'Areia', colorHex: '#C9B49A' },
        { colorName: 'Navy', colorHex: '#090044' },
      ],
      availableSizes: [{ size: 'PP' }, { size: 'P' }, { size: 'M' }, { size: 'G' }],
      materials: [{ material: 'Fio de algodão Egipcio 100%' }, { material: 'Fio de viscose' }],
    },
    {
      name: 'Vestido Essência',
      slug: 'vestido-essencia',
      sku: 'PC-VST-001',
      shortDescription: 'Vestido midi em crochê aberto com forro, acabamento impecável. Fluido, elegante e atemporal.',
      status: 'available' as const,
      stockQuantity: 2,
      minimumStock: 2,
      category: categories['vestidos-saias'],
      collection: cols['essencia'],
      productType: 'both',
      featured: true,
      active: true,
      displayOrder: 2,
      availableColors: [
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
        { colorName: 'Nude', colorHex: '#D4A898' },
      ],
      availableSizes: [{ size: 'P' }, { size: 'M' }, { size: 'G' }],
      materials: [{ material: 'Fio de algodão premium' }, { material: 'Forro de viscose' }],
    },
    {
      name: 'Saia Brisa',
      slug: 'saia-brisa',
      sku: 'PC-SKT-001',
      shortDescription: 'Saia midi em crochê rendado, leve e fluida. Perfeita para dias quentes com elegância natural.',
      status: 'last_units' as const,
      stockQuantity: 1,
      minimumStock: 2,
      category: categories['vestidos-saias'],
      collection: cols['brisa'],
      productType: 'both',
      featured: true,
      active: true,
      displayOrder: 3,
      availableColors: [
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
        { colorName: 'Areia', colorHex: '#C9B49A' },
      ],
      availableSizes: [{ size: 'P' }, { size: 'M' }, { size: 'G' }],
      materials: [{ material: 'Fio de algodão macio' }],
    },
    {
      name: 'Conjunto Serena',
      slug: 'conjunto-serena',
      sku: 'PC-CNJ-001',
      shortDescription: 'Conjunto top + saia em crochê grosso com acabamento artesanal exclusivo. Sofisticado e atemporal.',
      status: 'custom_order' as const,
      stockQuantity: 0,
      minimumStock: 1,
      productionDays: 21,
      category: categories['conjuntos'],
      collection: cols['serena'],
      productType: 'custom',
      featured: true,
      active: true,
      displayOrder: 4,
      availableColors: [
        { colorName: 'Caramelo', colorHex: '#C4895A' },
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
        { colorName: 'Terracota', colorHex: '#C06A44' },
      ],
      availableSizes: [{ size: 'PP' }, { size: 'P' }, { size: 'M' }, { size: 'G' }, { size: 'GG' }],
      materials: [{ material: 'Fio de algodão rústico' }, { material: 'Fio de juta natural' }],
    },
    {
      name: 'Cropped Lua',
      slug: 'cropped-lua',
      sku: 'PC-TOP-002',
      shortDescription: 'Cropped curto em ponto rendado refinado. Leveza e sofisticação em uma só peça versátil.',
      status: 'available' as const,
      stockQuantity: 5,
      minimumStock: 2,
      category: categories['tops-croppers'],
      collection: cols['brisa'],
      productType: 'both',
      featured: true,
      active: true,
      displayOrder: 5,
      availableColors: [
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
        { colorName: 'Rosa nude', colorHex: '#E8C4B8' },
        { colorName: 'Areia', colorHex: '#C9B49A' },
      ],
      availableSizes: [{ size: 'PP' }, { size: 'P' }, { size: 'M' }, { size: 'G' }],
      materials: [{ material: 'Fio de algodão fino' }],
    },
    {
      name: 'Kimono Areia',
      slug: 'kimono-areia',
      sku: 'PC-KIM-001',
      shortDescription: 'Kimono longo em crochê aberto com acabamento em macramê. Elegância boho-chic para todas as ocasiões.',
      status: 'custom_order' as const,
      stockQuantity: 0,
      minimumStock: 1,
      productionDays: 14,
      category: categories['acessorios'],
      collection: cols['serena'],
      productType: 'custom',
      featured: true,
      active: true,
      displayOrder: 6,
      availableColors: [
        { colorName: 'Areia', colorHex: '#C9B49A' },
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
        { colorName: 'Bege', colorHex: '#D9C9B5' },
      ],
      availableSizes: [{ size: 'Único' }],
      materials: [{ material: 'Fio de algodão cru' }, { material: 'Fio de macramê' }],
    },
    {
      name: 'Top Rendado Serena',
      slug: 'top-rendado-serena',
      sku: 'PC-TOP-003',
      shortDescription: 'Top em crochê rendado da coleção Serena, com alças finas e detalhe de costura artesanal.',
      status: 'available' as const,
      stockQuantity: 3,
      minimumStock: 2,
      category: categories['tops-croppers'],
      collection: cols['serena'],
      productType: 'both',
      featured: false,
      active: true,
      displayOrder: 7,
      availableColors: [
        { colorName: 'Caramelo', colorHex: '#C4895A' },
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
      ],
      availableSizes: [{ size: 'PP' }, { size: 'P' }, { size: 'M' }],
      materials: [{ material: 'Fio de algodão 100%' }],
    },
    {
      name: 'Vestido Brisa',
      slug: 'vestido-brisa',
      sku: 'PC-VST-002',
      shortDescription: 'Vestido curto em crochê leve com recorte na cintura. Perfeito para o verão com muita elegância.',
      status: 'unavailable' as const,
      stockQuantity: 0,
      minimumStock: 1,
      category: categories['vestidos-saias'],
      collection: cols['brisa'],
      productType: 'custom',
      featured: false,
      active: true,
      displayOrder: 8,
      availableColors: [
        { colorName: 'Off-white', colorHex: '#F8F4EE' },
      ],
      availableSizes: [{ size: 'P' }, { size: 'M' }, { size: 'G' }],
      materials: [{ material: 'Fio de algodão ultrafino' }],
    },
  ]

  for (const product of productsData) {
    try {
      await payload.create({ collection: 'products', data: product as any })
      console.log(`  ✅ ${product.name} (${product.status})`)
    } catch (err) {
      console.log(`  ⚠️  ${product.name} (erro ou já existe)`)
    }
  }

  // ===== Custom Orders (sample) =====
  console.log('\n📋 Criando pedidos de exemplo...')

  const sampleOrders = [
    {
      clientName: 'Ana Beatriz Lima',
      whatsapp: '11999887766',
      email: 'ana@email.com',
      productInterest: 'Top Aura',
      size: 'P',
      color: 'Off-white',
      customizations: 'Gostaria com alça mais larga',
      status: 'in_production' as const,
      source: 'website' as const,
    },
    {
      clientName: 'Carla Mendonça',
      whatsapp: '11988776655',
      email: 'carla@email.com',
      productInterest: 'Vestido Essência',
      size: 'M',
      color: 'Nude',
      desiredDeadline: 'Para o Natal',
      status: 'analyzing' as const,
      source: 'instagram' as const,
    },
    {
      clientName: 'Julia Santos',
      whatsapp: '11977665544',
      email: 'julia@email.com',
      productInterest: 'Kimono Areia',
      size: 'Único',
      color: 'Areia',
      observations: 'Para presentear',
      status: 'new' as const,
      source: 'website' as const,
    },
  ]

  for (const order of sampleOrders) {
    try {
      await payload.create({ collection: 'custom-orders', data: order })
      console.log(`  ✅ Pedido de ${order.clientName}`)
    } catch {
      console.log(`  ⚠️  Pedido de ${order.clientName} (erro)`)
    }
  }

  console.log('\n🎉 Seed concluído com sucesso!')
  console.log('\n📌 Acesse o painel em: http://localhost:3000/admin')
  console.log('   Login: admin@petitcrochet.com.br')
  console.log('   Senha: PetitCrochet@2025\n')

  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Erro no seed:', err)
  process.exit(1)
})
