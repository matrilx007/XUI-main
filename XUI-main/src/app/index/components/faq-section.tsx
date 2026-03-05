"use client"

import { CircleHelp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'

type FaqItem = {
  value: string
  question: string
  answer: string
}

const faqItems: FaqItem[] = [
  {
    value: 'item-1',
    question: '如何开始使用服务？',
    answer:
      '注册账号后，选择适合您的套餐并完成支付。然后在控制面板获取订阅链接，导入到您的客户端即可开始使用。我们提供详细的使用文档和视频教程。',
  },
  {
    value: 'item-2',
    question: '支持哪些设备和平台？',
    answer:
      '我们支持 Windows、macOS、Linux、iOS、Android 等主流平台。推荐使用 Clash、V2Ray、Shadowrocket 等客户端。每个套餐都有设备数量限制，具体请查看套餐详情。',
  },
  {
    value: 'item-3',
    question: '流量是如何计算的？',
    answer:
      '流量按照上传和下载的总和计算。未使用的流量不会累积到下个月。您可以在控制面板实时查看流量使用情况。流量用完后，您可以升级套餐或等待下月重置。',
  },
  {
    value: 'item-4',
    question: '节点速度慢怎么办？',
    answer:
      '首先尝试切换其他节点，我们在全球部署了多个高速节点。如果问题持续，请检查本地网络环境或联系客服。我们提供7x24小时技术支持，确保您的使用体验。',
  },
  {
    value: 'item-5',
    question: '可以退款吗？',
    answer:
      '我们提供购买后3天内无理由退款服务。如遇服务问题导致无法正常使用，请联系客服处理。退款将原路返回到您的支付账户，并扣除部分手续费，预计1-3个工作日到账。',
  },
  {
    value: 'item-6',
    question: '数据安全有保障吗？',
    answer:
      '我们采用企业级加密技术，所有流量都经过加密传输。我们严格遵守无日志政策，不记录、不存储用户的任何浏览数据和个人隐私信息，确保您的数据安全。',
  },
]

const FaqSection = () => {
  return (
    <section id="faq" className="py-24 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16">
          <Badge variant="default" className="mb-4">常见问题</Badge>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
            常见问题解答
          </h2>
          <p className="text-lg text-muted-foreground">
            关于服务使用、套餐选择和技术支持的常见问题。如有其他疑问，欢迎联系客服。
          </p>
        </div>

        {/* FAQ Content */}
        <div className="max-w-4xl mx-auto">
          <div className='bg-transparent'>
            <div className='p-0'>
              <Accordion type='single' collapsible className='space-y-5'>
                {faqItems.map(item => (
                  <AccordionItem key={item.value} value={item.value} className='rounded-md !border bg-transparent'>
                    <AccordionTrigger className='cursor-pointer items-center gap-4 rounded-none bg-transparent py-2 ps-3 pe-4 hover:no-underline data-[state=open]:border-b'>
                      <div className='flex items-center gap-4'>
                        <div className='bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full'>
                          <CircleHelp className='size-5' />
                        </div>
                        <span className='text-start font-semibold'>{item.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className='p-4 bg-transparent'>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>

          {/* Contact Support CTA */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              还有其他问题？我们随时为您服务。
            </p>
            <Button className='cursor-pointer' asChild>
              <a href="/ticket">
                联系客服
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export { FaqSection }
