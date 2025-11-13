import React from 'react';
import { Achievement, GuideSection, DailyTask } from './types';
import { TrashIcon } from './components/icons/TrashIcon';
import { WalkIcon } from './components/icons/WalkIcon';
import { WaterDropIcon } from './components/icons/WaterDropIcon';
import { PencilIcon } from './components/icons/PencilIcon';
import { LungsIcon } from './components/icons/LungsIcon';
import { GiftIcon } from './components/icons/GiftIcon';


export const ACHIEVEMENTS: Achievement[] = [
  { id: 1, days: 1, title: "Primeiro Dia!", message: "Você venceu o primeiro desafio! Continue firme! 💪" },
  { id: 2, days: 3, title: "72 Horas de Luta", message: "A nicotina está saindo do seu corpo. Você é forte!" },
  { id: 3, days: 7, title: "Uma Semana Livre", message: "Uma semana inteira sem fumar! Celebre essa grande vitória! 🎉" },
  { id: 4, days: 15, title: "Quinze Dias de Sucesso", message: "Metade de um mês! Sua saúde está melhorando a cada dia." },
  { id: 5, days: 30, title: "Um Mês de Liberdade", message: "Parabéns! Você completou um mês. O mais difícil já passou!" },
  { id: 6, days: 60, title: "Dois Meses de Conquista", message: "Seu risco de ataque cardíaco já diminuiu significativamente." },
  { id: 7, days: 90, title: "90 Dias de um Novo Fôlego", message: "Três meses! Seus pulmões estão se curando maravilhosamente." },
  { id: 8, days: 180, title: "Seis Meses de Renovação", message: "Meio ano sem cigarro! Você é uma inspiração." },
  { id: 9, days: 365, title: "Um Ano de Vitória!", message: "Você conseguiu! Um ano inteiro como não-fumante. Parabéns! 🏆" },
  { id: 10, days: 5, title: "Foco Total!", message: "Você completou 5 tarefas! Continue assim!" },
  { id: 11, days: 7, title: "Semana 1 Vencida!", message: "Você completou todas as tarefas da primeira semana! Incrível!" },
];

export const MOTIVATIONAL_QUOTES: string[] = [
  "Cada minuto sem cigarro é uma vitória.",
  "Sua respiração já está mais limpa hoje!",
  "Você economizou o suficiente para comprar algo que gosta.",
  "Você está limpando seu corpo a cada respiração.",
  "Seu futuro está livre das cinzas.",
  "A cada minuto, seu pulmão agradece.",
  "Mais vida, mais energia, mais liberdade.",
  "Respire fundo. Continue firme, você está indo muito bem!",
];

export const DAILY_TASKS: DailyTask[] = [
    { day: 1, title: "Jogue fora isqueiros e cinzeiros", description: "Elimine as tentações visuais. Um ambiente limpo ajuda a manter o foco.", icon: TrashIcon },
    { day: 2, title: "Caminhe por 10 minutos", description: "A atividade física leve ajuda a reduzir o estresse e a vontade de fumar.", icon: WalkIcon },
    { day: 3, title: "Beba 2L de água", description: "Manter-se hidratado ajuda a limpar as toxinas do corpo e diminui a fissura.", icon: WaterDropIcon },
    { day: 4, title: "Anote 3 motivos para parar", description: "Relembre-se do porquê você começou essa jornada. Mantenha seus motivos por perto.", icon: PencilIcon },
    { day: 5, title: "Faça um exercício de respiração", description: "Use a função 'Respire' do app para acalmar a ansiedade e controlar a vontade.", icon: LungsIcon },
    { day: 6, title: "Evite um gatilho", description: "Identifique uma situação que te dava vontade de fumar (ex: café) e a evite hoje.", icon: PencilIcon },
    { day: 7, title: "Recompense-se com algo saudável", description: "Você completou uma semana! Use parte do dinheiro que economizou para se presentear.", icon: GiftIcon },
];

export const GUIDE_CONTENT: GuideSection[] = [
    {
        title: "Entendendo o Vício",
        content: [
            "A nicotina é a principal substância no cigarro que causa dependência. Ela age no cérebro, liberando dopamina e criando uma sensação de prazer.",
            "Entender que o vício é químico e psicológico é o primeiro passo. Você não está lutando apenas contra um 'mau hábito', mas contra uma dependência real."
        ]
    },
    {
        title: "Primeiros Dias Sem Fumar",
        content: [
            "Os primeiros dias são os mais difíceis devido à crise de abstinência. Sintomas comuns incluem irritabilidade, ansiedade e forte desejo de fumar.",
            "Beba muita água, evite gatilhos (como café ou álcool, se associados ao fumo) e mantenha-se ocupado. Lembre-se: o desejo intenso dura apenas alguns minutos."
        ]
    },
    {
        title: "Lidando com Recaídas",
        content: [
            "Uma recaída não é um fracasso, mas um aprendizado. Muitas pessoas tentam várias vezes antes de parar definitivamente.",
            "Se você recair, não desista. Analise o que o levou a fumar e planeje como evitar essa situação no futuro. Jogue fora o resto do maço e retome seu compromisso imediatamente."
        ]
    },
    {
        title: "Técnicas de Respiração",
        content: [
            "Quando sentir vontade de fumar, pratique a respiração profunda. Inspire lentamente pelo nariz por 4 segundos, segure por 4 segundos e expire lentamente pela boca por 6 segundos.",
            "Essa técnica ajuda a acalmar o sistema nervoso, reduzir a ansiedade e oxigenar o cérebro, diminuindo a intensidade da fissura."
        ]
    },
    {
        title: "Benefícios no Corpo Dia a Dia",
        content: [
            "Em 20 minutos: sua pressão arterial e pulsação voltam ao normal.",
            "Em 8 horas: o nível de nicotina e monóxido de carbono no sangue se reduzem pela metade.",
            "Em 24 horas: o monóxido de carbono é eliminado do seu corpo. Seus pulmões começam a limpar o muco e os resíduos.",
            "Em 48 horas: não há mais nicotina em seu corpo. Seu paladar e olfato melhoram.",
            "Em 1 ano: seu risco de doença cardíaca é metade do de um fumante."
        ]
    }
];