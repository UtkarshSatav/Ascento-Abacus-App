import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, RADIUS, SPACING, SHADOWS } from '../theme';
import AppHeader from '../components/AppHeader';
import BottomNav from '../components/BottomNav';

const { width: SCREEN_W } = Dimensions.get('window');

// ─── Abacus Program Data ─────────────────────────────────────────────────────

const ABACUS_LEVELS = [
  {
    level: 'O', name: 'Foundations', subtitle: 'Pre-Level Introduction',
    duration: '6–8 Weeks',
    format: '45 min class · 5 min warm-up · 15 min concept · 15 min practice · 10 min worksheet',
    tags: ['Abacus basics', 'Basic add & subtract', 'Focus & speed'],
    sections: [
      { title: 'Basics', items: ['Parts of abacus', 'Bead values (1 & 5)', 'Numbers 1–20'] },
      { title: 'Place Value', items: ['Ones & tens', 'Numbers up to 99'] },
      { title: 'Addition', items: ['Simple addition (no carry)', 'Practice + oral'] },
      { title: 'Subtraction', items: ['Simple subtraction (no borrow)', 'Mixed practice + speed'] },
    ],
  },
  {
    level: '1', name: 'Core Basics', duration: '12 Weeks · Numbers up to 99',
    tags: ['Strong basics', 'Speed & accuracy'],
    sections: [
      { title: 'Basics', items: ['Parts of abacus', 'Bead values', 'Finger movements'] },
      { title: 'Numbers', items: ['Ones & tens', 'Numbers up to 99'] },
      { title: 'Addition', items: ['Simple addition (carry)', 'Practice + oral'] },
      { title: 'Subtraction', items: ['Subtraction (no borrow)', 'Mixed practice + speed'] },
      { title: 'Complements', items: ['Complements: 10-complement', 'Use in carry & borrow'] },
      { title: 'Mixed Practice', items: ['Addition + subtraction + complements', 'Speed test'] },
    ],
  },
  {
    level: '2', name: 'Carry & Borrow', duration: '12 Weeks · Numbers up to 999',
    tags: ['Carry & borrow', 'Listening sums'],
    sections: [
      { title: 'Revision + Digit', items: ['Level 1 revision', 'Hundreds place', 'Up to 999'] },
      { title: 'Addition (Carry)', items: ['Carry method', 'Use of complements', 'Practice'] },
      { title: 'Subtraction (Borrow)', items: ['Borrow method', 'Use of complements'] },
      { title: 'Mixed Practice', items: ['3–4 digit sums', 'Speed building'] },
      { title: 'Oral & Visualization', items: ['Listening sums', 'Mental visualization'] },
      { title: 'Speed + Test', items: ['Full practice', 'Speed test', 'Final assessment'] },
    ],
  },
  {
    level: '3', name: 'Multi-Digit & Multiplication Intro', duration: '12 Weeks · 4 digits up to 9999',
    tags: ['Multi-digit', 'Multiplication intro'],
    sections: [
      { title: 'Revision + 4 Digits', items: ['Thousands place', 'Up to 9999'] },
      { title: 'Advanced Addition', items: ['Big carry method'] },
      { title: 'Advanced Subtraction', items: ['Multi-digit subtraction', 'Fast borrow'] },
      { title: 'Multiplication Intro', items: ['Basic multiplication on abacus', 'Small tables'] },
      { title: 'Oral & Visualization', items: ['Mental image of abacus'] },
      { title: 'Speed + Test', items: ['Mixed operations', 'Final assessment'] },
    ],
  },
  {
    level: '4', name: 'Division Intro', duration: '12 Weeks · Rows: 5',
    tags: ['Division basics', 'Mental speed'],
    sections: [
      { title: 'Revision', items: ['Level 3 revision', 'Speed improvement', '6 rows'] },
      { title: 'Add & Subtract (Adv.)', items: ['Faster carry & borrow', 'Oral sums'] },
      { title: 'Multiplication (Int)', items: ['2-digit multiplication', 'Abacus techniques'] },
      { title: 'Division Intro', items: ['Basic division on abacus', 'Simple problems'] },
      { title: 'Oral & Visualization', items: ['Mental calculation', 'Speed drills'] },
      { title: 'Speed + Test', items: ['Mixed operations', 'Final assessment'] },
    ],
  },
  {
    level: '5', name: 'High Speed', duration: '12 Weeks · Rows: 8',
    tags: ['High speed', 'Strong mult & div'],
    sections: [
      { title: 'Revision + Row Increase', items: ['Level 4 revision', '8 rows', 'Speed up'] },
      { title: 'Add & Sub (High Speed)', items: ['Faster multi-digit', 'Advanced carry & borrow'] },
      { title: 'Multiplication (Adv.)', items: ['2–3 digit multiplication', 'Faster techniques'] },
      { title: 'Division (Int)', items: ['Division technique', 'Step-by-step solving'] },
      { title: 'Oral & Visualization', items: ['Visualization practice', 'Speed drills'] },
      { title: 'Speed + Test', items: ['Mixed operations', 'Final assessment'] },
    ],
  },
  {
    level: '6', name: 'Expert Operations', duration: '12 Weeks · Rows: 7',
    tags: ['Expert level speed', 'Strong mental maths'],
    sections: [
      { title: 'Revision + Row Increase', items: ['Level 5 revision', '7 rows'] },
      { title: 'Add & Sub (Expert)', items: ['High speed multi-digit', 'Advanced'] },
      { title: 'Multiplication (Adv.)', items: ['3-digit multiplication', 'Faster methods'] },
      { title: 'Division (Adv.)', items: ['Complex division', 'Accuracy focus'] },
      { title: 'Mental Maths', items: ['Mental multiplication', 'Without abacus practice'] },
      { title: 'Speed + Test', items: ['Mixed operations', 'Final assessment'] },
    ],
  },
  {
    level: '7', name: 'Mastery Level', duration: '12 Weeks · Rows: 8',
    tags: ['Master-level speed', 'Strong mental maths'],
    sections: [
      { title: 'Revision + Row Increase', items: ['Level 6 revision', '8 rows'] },
      { title: 'Add & Sub (Mastery)', items: ['Ultra-fast multi-digit', 'Advanced methods'] },
      { title: 'Multiplication (High)', items: ['3–4 digit multiplication', 'Fast methods'] },
      { title: 'Division (High)', items: ['Complex division', 'Accuracy + speed'] },
      { title: 'Mental Maths (Adv.)', items: ['Mental calculation', 'Without abacus solving'] },
      { title: 'Speed + Test', items: ['Mixed operations', 'Final assessment'] },
    ],
  },
  {
    level: '8', name: 'Final Level', duration: '12 Weeks · Rows: 8 · Decimals introduced',
    tags: ['Master calculation', 'Mental maths'],
    sections: [
      { title: 'Revision + Row Increase', items: ['Level 7 revision', '8 rows', 'Speed'] },
      { title: 'Add & Sub (Expert)', items: ['Ultra-fast multi-digit', 'Accuracy focus'] },
      { title: 'Multiplication (Expert)', items: ['4 digit multiplication', 'Advanced techniques'] },
      { title: 'Division (Expert)', items: ['Complex division', 'Speed + accuracy'] },
      { title: 'Decimals & More', items: ['Decimal addition & subtraction', 'Abacus practice'] },
      { title: 'Final Speed Test', items: ['Mixed operations', 'Certification readiness'] },
    ],
  },
  {
    level: '9', name: 'Advanced Mastery', duration: '12 Weeks · Rows: 9',
    tags: ['Complete mastery', 'Mental maths ace boss'],
    sections: [
      { title: 'Revision + Row Increase', items: ['Level 8 revision', 'Est rows', 'Speed'] },
      { title: 'Add & Sub', items: ['Large multi-digit', 'Decimal operations', 'Fast ops'] },
      { title: 'Multiplication (Mastery)', items: ['Large number multiplication', 'Fast methods'] },
      { title: 'Division (Mastery)', items: ['Complex division', 'Advanced methods'] },
      { title: 'Mental Maths (Expert)', items: ['Full visualization', 'Without abacus', 'Ultra-fast'] },
      { title: 'Final Mastery Test', items: ['Mixed ops', 'Speed competition', 'Final certification'] },
    ],
  },
  {
    level: '10', name: 'Grand Master', duration: '16 Weeks · Ext. · Negative introduced',
    tags: ['Grand-master level', 'Complete mental mastery', 'Max speed & confidence'],
    sections: [
      { title: 'Revision + Ultra Speed', items: ['Level 9 revision', 'Est rows', 'Ultra speed commands'] },
      { title: 'Advanced Operations', items: ['Decimal carry & borrow ops', 'Negative sums'] },
      { title: 'Mult & Div (Expert)', items: ['Large multiplication', 'Complex decimal division'] },
      { title: 'Mixed Ops Mastery', items: ['All operations including negative sums'] },
      { title: 'Mental Maths (Grand)', items: ['Full visualization mastery', 'Ultra-fast drills'] },
      { title: 'Final Certification', items: ['Grand speed test', 'Competition', 'Final graduation'] },
    ],
  },
];

// ─── Vedic Maths Data ────────────────────────────────────────────────────────

const VEDIC_LEVELS = [
  {
    level: '1', name: 'Foundations of Speed', subtitle: 'Rapid arithmetic · Vinculum · Complements',
    sections: [
      { title: 'ARITHMETIC', items: ['Rapid addition', 'Rapid decimal addition', 'Rapid subtraction', 'Rapid decimal subtraction'] },
      { title: 'MULTIPLICATION', highlighted: 'Nikhilam Navatashcaramam Dashatah — subtraction from base', items: ['Multiplication tables', 'Power of 5, 25, 125', 'Arambh method', 'Andhyok method'] },
      { title: 'DIVISION', items: ['Rapid division', 'Division by 5, 25, 125'] },
      { title: 'VINCULUM SYSTEM', items: ['Vinculate — unit place', 'Vinculate — tens place', 'Vinculate — hundreds place', 'Devinculate — unit place', 'Devinculate — tens place', 'Devinculate — hundreds place', 'Vinculum addition', 'Vinculum subtraction'] },
    ],
  },
  {
    level: '2', name: 'Extended Operations', subtitle: 'Higher rows · Nikhilam · Duplex numbers',
    sections: [
      { title: 'ARITHMETIC (HIGHER ROWS)', items: ['Rapid addition — higher rows', 'Rapid decimal addition — higher rows', 'Rapid subtraction — higher rows', 'Rapid decimal subtraction'] },
      { title: 'MULTIPLICATION', highlighted: 'Nikhilam sutras — base & sub-base method', items: ['Multiplication by 11', 'Duplex numbers', 'By 12, 13, 14…', 'By 21, 31, 41…', 'Nikhilam sutra method'] },
      { title: 'DIVISION', highlighted: 'Nikhilam — complementary method', items: ['Nikhilam sutras division', 'Duplex number division', 'Division by 21, 31, 41…'] },
    ],
  },
  {
    level: '3', name: 'Sutras & Algebra', subtitle: 'Digital roots · Urdhvatiryak · Polynomials',
    sections: [
      { title: 'DIGITAL ROOTS', items: ['Digital roots — addition', 'Digital roots — subtraction'] },
      { title: 'MULTIPLICATION', highlighted: 'Ek nyunain Purvena · Urdhvatiryak (universal) sutras', items: ['Series of 9s — equal numbers', 'Urdhvatiryak sutra — universal method'] },
      { title: 'DIVISION', highlighted: 'Dhwajank & Vilokaman sutras', items: ['Dhwajank sutra', 'Vilokaman sutra', 'Binomial division'] },
      { title: 'POWERS & ROOTS', items: ['Squares', 'Square roots'] },
      { title: 'ALGEBRA', items: ['Algebraic polynomials', 'Polynomial operations'] },
    ],
  },
  {
    level: '4', name: 'Mastery & Higher Maths', subtitle: 'HCF · LCM · Fractions · Cube roots · Equations',
    sections: [
      { title: 'NUMBER THEORY', items: ['HCF', 'LCM', 'Prime factorization', 'Digital roots — multiplication'] },
      { title: 'ADVANCED MULTIPLICATION', items: ['Amazing multiplication — higher digits', 'More base method', 'Less base method', 'Criss-cross method'] },
      { title: 'ADVANCED DIVISION', items: ['Amazing division — higher digits', 'Decimal division', 'Decimal to integer'] },
      { title: 'FRACTIONS', items: ['Fraction simplification', 'Fraction addition', 'Fraction subtraction'] },
      { title: 'POWERS, ROOTS & EQUATIONS', items: ['Find squares', 'Square — digital roots', 'Square roots — digital roots', 'Cube roots — digital roots', 'Solve equations'] },
    ],
  },
];

const VEDIC_SUTRAS = ['Nikhilam Navatashcaramam Dashatah', 'Urdhvatiryak', 'Ek Nyunain Purvena', 'Dhwajank', 'Vilokaman', 'Vinculum System'];

// ─── Play School Data ────────────────────────────────────────────────────────

const PLAYSCHOOL_LEVELS = [
  {
    level: 'Toddler', ageRange: '1.5 – 2.5 years', category: 'EARLY YEARS',
    subjects: [
      { name: 'SENSES', color: '#f59e0b', topics: ['Colors', 'Shapes'] },
      { name: 'MOTOR', color: '#ef4444', topics: ['Motor skills development', 'Free play'] },
      { name: 'LANGUAGE', color: '#8b5cf6', topics: ['Rhymes', 'Songs'] },
      { name: 'SOCIAL', color: '#22c55e', topics: ['Social skills'] },
    ],
  },
  {
    level: 'Pre-Nursery', ageRange: '2.5 – 3.5 years', category: 'EARLY YEARS',
    subjects: [
      { name: 'WRITING', color: '#6366f1', topics: ['Lines (pre-writing)'] },
      { name: 'ENGLISH', color: '#3b82f6', topics: ['Alphabet introduction'] },
      { name: 'MATHS', color: '#f59e0b', topics: ['Numbers 1–10'] },
      { name: 'SENSES', color: '#f59e0b', topics: ['Colors', 'Shapes'] },
      { name: 'LANGUAGE', color: '#8b5cf6', topics: ['Rhymes', 'Stories'] },
    ],
  },
  {
    level: 'Nursery', ageRange: '3.5 – 4.5 years', category: 'EARLY YEARS',
    subjects: [
      { name: 'ENGLISH', color: '#3b82f6', topics: ['A–Z', 'A–Z small', 'Phonics'] },
      { name: 'MATHS', color: '#f59e0b', topics: ['Numbers 1–50', 'Matching', 'Coloring'] },
      { name: 'HINDI', color: '#ef4444', topics: ['Swar', 'Basic Hindi'] },
    ],
  },
  {
    level: 'LKG', ageRange: '4 – 5 years', category: 'PRE-PRIMARY',
    subjects: [
      { name: 'ENGLISH', color: '#3b82f6', topics: ['3-letter words', 'Small sentences'] },
      { name: 'MATHS', color: '#f59e0b', topics: ['Numbers 1–100', 'Basic operations'] },
      { name: 'EVS', color: '#22c55e', topics: ['Environment'] },
      { name: 'HINDI', color: '#ef4444', topics: ['Swar', 'Vyanjan', '2-letter words'] },
    ],
  },
  {
    level: 'UKG', ageRange: '5 – 6 years', category: 'PRE-PRIMARY',
    subjects: [
      { name: 'ENGLISH', color: '#3b82f6', topics: ['Reading', 'Comprehension'] },
      { name: 'MATHS', color: '#f59e0b', topics: ['Numbers 1–200', 'Addition', 'Subtraction'] },
      { name: 'GK & EVS', color: '#22c55e', topics: ['General knowledge', 'Environment'] },
      { name: 'HINDI', color: '#ef4444', topics: ['Vyanjan', '2–3 letter words', 'Simple sentences'] },
    ],
  },
  {
    level: 'Class 1', ageRange: '6 – 7 years', category: 'PRIMARY CLASSES',
    subjects: [
      { name: 'ENGLISH', color: '#3b82f6', topics: ['Reading', 'Writing', 'Phonics', 'Grammar', 'Dictation', 'Comprehension'] },
      { name: 'MATHS', color: '#f59e0b', topics: ['Addition', 'Subtraction', 'Multiplication'] },
      { name: 'EVS', color: '#22c55e', topics: ['EVS'] },
      { name: 'HINDI', color: '#ef4444', topics: ['Matra', 'Words & sentences'] },
    ],
  },
  {
    level: 'Class 2', ageRange: '7 – 8 years', category: 'PRIMARY CLASSES',
    subjects: [
      { name: 'ENGLISH', color: '#3b82f6', topics: ['Fluent reading', 'Fluent writing', 'Nouns & pronouns', 'Tenses', 'Creative writing'] },
      { name: 'MATHS', color: '#f59e0b', topics: ['All 4 operations'] },
      { name: 'GK & EVS', color: '#22c55e', topics: ['General knowledge', 'Environment'] },
      { name: 'HINDI', color: '#ef4444', topics: ['Matra', 'Paragraph', 'Grammar'] },
    ],
  },
];

// ─── Core Program Cards ──────────────────────────────────────────────────────

const CORE_PROGRAMS = [
  {
    id: 'abacus',
    icon: 'calculator',
    color: COLORS.primary,
    colorLight: COLORS.primaryLight,
    title: 'Ascento Abacus Program',
    desc: 'A structured 12-week per-level journey from foundational abacus basics through grand master mental mathematics mastery.',
    age: 'Ages 4–14',
    format: '120 min, twice a week',
    points: ['11 progressive levels (O to 10)', 'Two-hand, four-finger methodology', 'Mental math mastery & visualization'],
    badge: 'Flagship',
    badgeColor: COLORS.primary,
  },
  {
    id: 'vedic',
    icon: 'book',
    color: '#7c3aed',
    colorLight: COLORS.purpleLight,
    title: 'Ascento Vedic Maths',
    desc: 'Ancient Vedic sutras applied to modern speed mathematics — from rapid arithmetic through algebraic polynomials and cube roots.',
    age: 'Ages 10+',
    format: '4 comprehensive levels',
    points: ['Vedic sutras & speed techniques', 'From rapid arithmetic to cube roots', '10x faster calculations'],
    badge: 'New',
    badgeColor: COLORS.green,
  },
  {
    id: 'playschool',
    icon: 'happy',
    color: '#e65d97',
    colorLight: '#fce4ec',
    title: 'Ascento Play School',
    desc: 'A nurturing early-learning journey that blends language, numeracy, and life skills — from first words through fluent reading and writing.',
    age: 'Age 1.5 – 8 years',
    format: 'Toddler to Class 2',
    points: ['7 stages from Toddler to Class 2', 'English, Hindi, Maths & EVS', 'Communication, confidence & motor skills'],
    badge: 'Popular',
    badgeColor: COLORS.accentAmber,
  },
];

// ─── Supplementary Programs ──────────────────────────────────────────────────

const SUPPLEMENTARY = [
  {
    id: 'brain', icon: 'fitness', color: COLORS.primary, colorLight: COLORS.primaryLight,
    title: 'Brain Gym', desc: 'Kinesiology-based movement exercises that improve left-right brain coordination and boost concentration.',
    age: 'Ages 5–15', meta: '120+ students', metaIcon: 'people-outline',
  },
  {
    id: 'handwriting', icon: 'create', color: COLORS.purple, colorLight: COLORS.purpleLight,
    title: 'Handwriting & Arts', desc: 'Cursive and print handwriting improvement with focus on grip, posture, and artistic calligraphy.',
    age: 'Ages 7+', meta: 'Certificate Included', metaIcon: 'star-outline',
  },
  {
    id: 'yoga', icon: 'leaf', color: COLORS.accentOrange, colorLight: COLORS.accentOrangeLight,
    title: 'Yoga & Zumba', desc: 'Holistic wellness combining yoga, rhythmic Zumba sessions, and mental clarity exercises.',
    age: 'For Females', meta: 'Ages 18+', metaIcon: 'person-outline',
  },
];

// ─── Accordion Level Component ───────────────────────────────────────────────

const AccordionLevel = ({ level, name, duration, tags, sections, color, subtitle, format }) => {
  const [open, setOpen] = useState(false);
  const animVal = useRef(new Animated.Value(0)).current;

  const toggle = () => {
    Animated.timing(animVal, {
      toValue: open ? 0 : 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setOpen(!open);
  };

  const chevronRotate = animVal.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] });

  return (
    <View style={[s.accordionWrap, { borderLeftColor: color }]}>
      <TouchableOpacity style={s.accordionHeader} onPress={toggle} activeOpacity={0.7}>
        <View style={[s.levelBadge, { backgroundColor: color }]}>
          <Text style={s.levelBadgeText}>{level}</Text>
        </View>
        <View style={s.accordionHeaderInfo}>
          <Text style={s.accordionTitle}>{name}</Text>
          {(duration || subtitle) && (
            <Text style={s.accordionSubtitle} numberOfLines={1}>{duration || subtitle}</Text>
          )}
        </View>
        <Animated.View style={{ transform: [{ rotate: chevronRotate }] }}>
          <Ionicons name="chevron-down" size={20} color={COLORS.textLight} />
        </Animated.View>
      </TouchableOpacity>

      {open && (
        <View style={s.accordionBody}>
          {format && (
            <View style={s.formatRow}>
              <Ionicons name="time-outline" size={12} color={COLORS.textLight} />
              <Text style={s.formatText}>{format}</Text>
            </View>
          )}
          {sections.map((sec, i) => (
            <View key={i} style={s.sectionBlock}>
              <Text style={[s.sectionTitle, { color }]}>{sec.title}</Text>
              {sec.highlighted && (
                <View style={[s.highlightedBox, { backgroundColor: color + '12', borderColor: color + '30' }]}>
                  <Text style={[s.highlightedText, { color: COLORS.textMid }]}>{sec.highlighted}</Text>
                </View>
              )}
              {sec.items.map((item, j) => (
                <View key={j} style={s.itemRow}>
                  <View style={[s.itemDot, { backgroundColor: color }]} />
                  <Text style={s.itemText}>{item}</Text>
                </View>
              ))}
            </View>
          ))}
          {tags && tags.length > 0 && (
            <View style={s.tagsRow}>
              {tags.map((tag, i) => (
                <View key={i} style={[s.tag, { backgroundColor: color + '15' }]}>
                  <Text style={[s.tagText, { color }]}>{tag}</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

// ─── Play School Level Card ──────────────────────────────────────────────────

const PlaySchoolCard = ({ level, ageRange, subjects }) => {
  const [open, setOpen] = useState(false);
  return (
    <View style={s.playCard}>
      <TouchableOpacity style={s.playCardHeader} onPress={() => setOpen(!open)} activeOpacity={0.7}>
        <View style={[s.levelBadge, { backgroundColor: '#e65d97' }]}>
          <Text style={[s.levelBadgeText, { fontSize: level.length > 3 ? 8 : 11 }]}>{level}</Text>
        </View>
        <View style={s.accordionHeaderInfo}>
          <Text style={s.accordionTitle}>{level}</Text>
          <Text style={s.accordionSubtitle}>Age {ageRange}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={COLORS.textLight} />
      </TouchableOpacity>
      {open && (
        <View style={s.playCardBody}>
          {subjects.map((subj, i) => (
            <View key={i} style={s.subjectRow}>
              <Text style={[s.subjectLabel, { color: subj.color }]}>{subj.name}</Text>
              <View style={s.topicChips}>
                {subj.topics.map((t, j) => (
                  <View key={j} style={[s.topicChip, { backgroundColor: subj.color + '15' }]}>
                    <Text style={[s.topicChipText, { color: subj.color }]}>{t}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

// ─── Detail Modal Content ────────────────────────────────────────────────────

const AbacusDetail = ({ onEnroll }) => (
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.detailScroll}>
    {/* Header */}
    <View style={s.detailHeader}>
      <View style={[s.detailBadge, { backgroundColor: COLORS.primary + '20' }]}>
        <Text style={[s.detailBadgeText, { color: COLORS.primary }]}>ASCENTO ABACUS PROGRAM</Text>
      </View>
      <Text style={s.detailTitle}>Complete Syllabus</Text>
      <Text style={s.detailTitleSub}>Levels O to 10</Text>
      <Text style={s.detailDesc}>A structured 12-week per-level journey from foundational abacus basics through grand master mental mathematics mastery.</Text>
    </View>

    {/* Class format */}
    <View style={s.formatCard}>
      <Text style={s.formatCardLabel}>STANDARD CLASS FORMAT</Text>
      <Text style={s.formatCardValue}>120 min, twice a week (Levels 1–10)</Text>
      <View style={s.formatDivider} />
      <View style={s.formatChips}>
        {['Warm-up + Oral', 'Concept Teaching', 'Worksheet + Speed', 'Abacus Practice'].map((c, i) => (
          <View key={i} style={s.formatChip}>
            <Text style={s.formatChipText}>{c}</Text>
          </View>
        ))}
      </View>
    </View>

    {/* Foundation */}
    <Text style={s.groupLabel}>FOUNDATION</Text>
    <AccordionLevel {...ABACUS_LEVELS[0]} color={COLORS.primary} />

    {/* Beginner */}
    <Text style={s.groupLabel}>BEGINNER — LEVELS 1 TO 4</Text>
    {ABACUS_LEVELS.slice(1, 5).map((l) => (
      <AccordionLevel key={l.level} {...l} color={COLORS.primary} />
    ))}

    {/* Intermediate */}
    <Text style={s.groupLabel}>INTERMEDIATE — LEVELS 5 TO 7</Text>
    {ABACUS_LEVELS.slice(5, 8).map((l) => (
      <AccordionLevel key={l.level} {...l} color={COLORS.primary} />
    ))}

    {/* Expert */}
    <Text style={s.groupLabel}>EXPERT — LEVELS 8 TO 10</Text>
    {ABACUS_LEVELS.slice(8, 11).map((l) => (
      <AccordionLevel key={l.level} {...l} color={COLORS.primary} />
    ))}

    {/* Enroll CTA */}
    <TouchableOpacity style={[s.detailEnroll, { backgroundColor: COLORS.primary }]} onPress={onEnroll} activeOpacity={0.85}>
      <Text style={s.detailEnrollText}>Enroll Now</Text>
      <Ionicons name="arrow-forward" size={18} color="#fff" />
    </TouchableOpacity>
    <View style={{ height: 30 }} />
  </ScrollView>
);

const VedicDetail = ({ onEnroll }) => (
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.detailScroll}>
    <View style={s.detailHeader}>
      <View style={[s.detailBadge, { backgroundColor: '#7c3aed20' }]}>
        <Text style={[s.detailBadgeText, { color: '#7c3aed' }]}>ASCENTO VEDIC MATHS PROGRAM</Text>
      </View>
      <Text style={s.detailTitle}>Complete Syllabus</Text>
      <Text style={s.detailTitleSub}>Levels 1 to 4</Text>
      <Text style={s.detailDesc}>Ancient Vedic sutras applied to modern speed mathematics — from rapid arithmetic through algebraic polynomials and cube roots.</Text>
    </View>

    <Text style={s.groupLabel}>ALL LEVELS</Text>
    {VEDIC_LEVELS.map((l) => (
      <AccordionLevel key={l.level} {...l} color="#7c3aed" />
    ))}

    {/* Sutras */}
    <View style={s.sutrasCard}>
      <Text style={s.sutrasLabel}>SUTRAS COVERED ACROSS THE PROGRAM</Text>
      <View style={s.sutrasChips}>
        {VEDIC_SUTRAS.map((st, i) => {
          const colors = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#8b5cf6', '#84cc16'];
          return (
            <View key={i} style={[s.sutraChip, { backgroundColor: colors[i] + '18' }]}>
              <Text style={[s.sutraChipText, { color: colors[i] }]}>{st}</Text>
            </View>
          );
        })}
      </View>
    </View>

    <TouchableOpacity style={[s.detailEnroll, { backgroundColor: '#7c3aed' }]} onPress={onEnroll} activeOpacity={0.85}>
      <Text style={s.detailEnrollText}>Enroll Now</Text>
      <Ionicons name="arrow-forward" size={18} color="#fff" />
    </TouchableOpacity>
    <View style={{ height: 30 }} />
  </ScrollView>
);

const PlaySchoolDetail = ({ onEnroll }) => {
  const categories = ['EARLY YEARS', 'PRE-PRIMARY', 'PRIMARY CLASSES'];
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.detailScroll}>
      <View style={s.detailHeader}>
        <View style={[s.detailBadge, { backgroundColor: '#e65d9720' }]}>
          <Text style={[s.detailBadgeText, { color: '#e65d97' }]}>ASCENTO PLAY SCHOOL</Text>
        </View>
        <Text style={s.detailTitle}>Complete Curriculum</Text>
        <Text style={s.detailTitleSub}>Toddler to Class 2</Text>
        <Text style={s.detailDesc}>A nurturing early-learning journey that blends language, numeracy, and life skills — from first words through fluent reading and writing.</Text>
      </View>

      {categories.map((cat) => (
        <View key={cat}>
          <Text style={s.groupLabel}>{cat}</Text>
          {PLAYSCHOOL_LEVELS.filter((l) => l.category === cat).map((l) => (
            <PlaySchoolCard key={l.level} {...l} />
          ))}
        </View>
      ))}

      {/* Focus */}
      <View style={s.sutrasCard}>
        <Text style={s.sutrasLabel}>PROGRAM FOCUS — WHAT EVERY CHILD DEVELOPS</Text>
        <View style={s.sutrasChips}>
          {[
            { label: 'Communication skills', color: '#ef4444' },
            { label: 'Confidence', color: '#3b82f6' },
            { label: 'Motor skills', color: '#22c55e' },
            { label: 'Social development', color: '#8b5cf6' },
          ].map((f, i) => (
            <View key={i} style={[s.sutraChip, { backgroundColor: f.color + '18' }]}>
              <Text style={[s.sutraChipText, { color: f.color }]}>{f.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={[s.detailEnroll, { backgroundColor: '#e65d97' }]} onPress={onEnroll} activeOpacity={0.85}>
        <Text style={s.detailEnrollText}>Enroll Now</Text>
        <Ionicons name="arrow-forward" size={18} color="#fff" />
      </TouchableOpacity>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
};

// ─── Main Screen ─────────────────────────────────────────────────────────────

const ProgramsScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [detailModal, setDetailModal] = useState(null);
  const [query, setQuery] = useState('');

  const allPrograms = [...CORE_PROGRAMS, ...SUPPLEMENTARY];
  const filtered = query
    ? allPrograms.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.desc.toLowerCase().includes(query.toLowerCase())
      )
    : null;

  const handleEnroll = () => {
    setDetailModal(null);
    navigation.navigate('Login');
  };

  return (
    <View style={s.root}>
      <AppHeader title="Our Programs" showBack onBack={() => navigation.navigate('Home')} />

      {/* Search */}
      <View style={s.searchWrap}>
        <View style={s.searchBox}>
          <Ionicons name="search-outline" size={18} color={COLORS.textLight} />
          <TextInput
            style={s.searchInput}
            placeholder="Search programs..."
            placeholderTextColor={COLORS.textLight}
            value={query}
            onChangeText={setQuery}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textLight} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.list}>
        {/* If searching, show flat results */}
        {filtered ? (
          <>
            {filtered.length === 0 ? (
              <View style={s.empty}>
                <Ionicons name="search" size={40} color={COLORS.borderMid} />
                <Text style={s.emptyText}>No programs found</Text>
              </View>
            ) : (
              filtered.map((item) => (
                <CoreProgramCard
                  key={item.id}
                  item={item}
                  onViewDetails={() => { setQuery(''); setDetailModal(item.id); }}
                  onEnroll={() => navigation.navigate('Login')}
                />
              ))
            )}
          </>
        ) : (
          <>
            {/* Core Programs */}
            <Text style={s.sectionHeading}>Core Programs</Text>
            <Text style={s.sectionSub}>Our flagship programs with structured curriculum and progressive levels.</Text>

            {CORE_PROGRAMS.map((item) => (
              <CoreProgramCard
                key={item.id}
                item={item}
                onViewDetails={() => setDetailModal(item.id)}
                onEnroll={() => navigation.navigate('Login')}
              />
            ))}

            {/* Supplementary */}
            <Text style={[s.sectionHeading, { marginTop: SPACING.xxl }]}>Supplementary Programs</Text>
            <Text style={s.sectionSub}>Additional programs to complement holistic development.</Text>

            {SUPPLEMENTARY.map((item) => (
              <View key={item.id} style={s.card}>
                <View style={s.cardTop}>
                  <View style={[s.cardIcon, { backgroundColor: item.colorLight }]}>
                    <Ionicons name={item.icon} size={26} color={item.color} />
                  </View>
                  <View style={s.cardInfo}>
                    <Text style={s.cardTitle}>{item.title}</Text>
                    <View style={s.agePill}>
                      <Text style={s.agePillText}>{item.age}</Text>
                    </View>
                  </View>
                </View>
                <Text style={s.cardDesc}>{item.desc}</Text>
                <View style={s.cardFooter}>
                  <View style={s.metaWrap}>
                    <Ionicons name={item.metaIcon} size={14} color={COLORS.textLight} />
                    <Text style={s.metaText}>{item.meta}</Text>
                  </View>
                  <TouchableOpacity
                    style={[s.enrollSmallBtn, { backgroundColor: item.color }]}
                    onPress={() => navigation.navigate('Login')}
                    activeOpacity={0.85}
                  >
                    <Text style={s.enrollSmallBtnText}>Enroll</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      <BottomNav activeScreen="Programs" onNavigate={(sc) => navigation.navigate(sc)} />

      {/* ─── Detail Modal ─── */}
      <Modal visible={!!detailModal} animationType="slide" presentationStyle="pageSheet">
        <View style={[s.modalRoot, { paddingTop: insets.top }]}>
          {/* Modal Header */}
          <View style={s.modalHeader}>
            <TouchableOpacity onPress={() => setDetailModal(null)} style={s.modalBack}>
              <Ionicons name="close" size={24} color={COLORS.textDark} />
            </TouchableOpacity>
            <Text style={s.modalHeaderTitle}>Program Details</Text>
            <View style={{ width: 40 }} />
          </View>

          {detailModal === 'abacus' && <AbacusDetail onEnroll={handleEnroll} />}
          {detailModal === 'vedic' && <VedicDetail onEnroll={handleEnroll} />}
          {detailModal === 'playschool' && <PlaySchoolDetail onEnroll={handleEnroll} />}
        </View>
      </Modal>
    </View>
  );
};

// ─── Core Program Card ───────────────────────────────────────────────────────

const CoreProgramCard = ({ item, onViewDetails, onEnroll }) => (
  <View style={[s.coreCard, { borderLeftColor: item.color, borderLeftWidth: 4 }]}>
    {/* Top row: icon + title + badge */}
    <View style={s.coreCardTop}>
      <View style={[s.cardIcon, { backgroundColor: item.colorLight }]}>
        <Ionicons name={item.icon} size={26} color={item.color} />
      </View>
      <View style={s.cardInfo}>
        <View style={s.coreCardTitleRow}>
          <Text style={s.coreCardTitle} numberOfLines={2}>{item.title}</Text>
          {item.badge && (
            <View style={[s.coreBadge, { backgroundColor: item.badgeColor + '18' }]}>
              <Text style={[s.coreBadgeText, { color: item.badgeColor }]}>{item.badge.toUpperCase()}</Text>
            </View>
          )}
        </View>
        <View style={s.coreCardMeta}>
          <View style={[s.agePill, { backgroundColor: item.color + '12' }]}>
            <Text style={[s.agePillText, { color: item.color }]}>{item.age}</Text>
          </View>
          <View style={s.metaWrap}>
            <Ionicons name="time-outline" size={12} color={COLORS.textLight} />
            <Text style={s.metaText}>{item.format}</Text>
          </View>
        </View>
      </View>
    </View>

    <Text style={s.coreCardDesc} numberOfLines={2}>{item.desc}</Text>

    {/* Points */}
    <View style={s.pointsList}>
      {item.points.map((pt, i) => (
        <View key={i} style={s.pointRow}>
          <Ionicons name="checkmark-circle" size={16} color={item.color} />
          <Text style={s.pointText}>{pt}</Text>
        </View>
      ))}
    </View>

    {/* Actions */}
    <View style={s.coreCardActions}>
      <TouchableOpacity
        style={[s.viewDetailsBtn, { borderColor: item.color }]}
        onPress={onViewDetails}
        activeOpacity={0.7}
      >
        <Text style={[s.viewDetailsBtnText, { color: item.color }]}>View Details</Text>
        <Ionicons name="arrow-forward" size={14} color={item.color} />
      </TouchableOpacity>
      <TouchableOpacity
        style={[s.enrollCardBtn, { backgroundColor: item.color }]}
        onPress={onEnroll}
        activeOpacity={0.85}
      >
        <Text style={s.enrollCardBtnText}>Enroll Now</Text>
      </TouchableOpacity>
    </View>
  </View>
);

// ─── Styles ──────────────────────────────────────────────────────────────────

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.backgroundLight },

  // Search
  searchWrap: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.backgroundLight, borderRadius: RADIUS.lg, paddingHorizontal: SPACING.md, height: 44, gap: SPACING.sm },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.textDark },

  // List
  list: { padding: SPACING.lg, gap: SPACING.md },

  // Section headings
  sectionHeading: { fontSize: 20, fontWeight: '700', color: COLORS.textDark, marginBottom: 2 },
  sectionSub: { fontSize: 13, color: COLORS.textLight, marginBottom: SPACING.md, lineHeight: 18 },

  // Generic card
  card: { backgroundColor: COLORS.cardBg, borderRadius: RADIUS.xl, padding: SPACING.lg, gap: SPACING.md, borderWidth: 1, borderColor: COLORS.borderLight, ...SHADOWS.card },
  cardTop: { flexDirection: 'row', gap: SPACING.md },
  cardIcon: { width: 52, height: 52, borderRadius: RADIUS.lg, alignItems: 'center', justifyContent: 'center' },
  cardInfo: { flex: 1, gap: 4 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },
  cardDesc: { fontSize: 13, color: COLORS.textMid, lineHeight: 19 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: COLORS.borderLight + '80', paddingTop: SPACING.md },

  // Meta
  metaWrap: { flexDirection: 'row', alignItems: 'center', gap: SPACING.xs },
  metaText: { fontSize: 11, color: COLORS.textLight, fontWeight: '500' },

  // Age pill
  agePill: { backgroundColor: COLORS.primaryLight, borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 2, alignSelf: 'flex-start' },
  agePillText: { fontSize: 10, fontWeight: '700', color: COLORS.primary },

  // Enroll small
  enrollSmallBtn: { borderRadius: RADIUS.md, paddingHorizontal: 16, paddingVertical: 8 },
  enrollSmallBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },

  // Core program card
  coreCard: { backgroundColor: COLORS.cardBg, borderRadius: RADIUS.xl, padding: SPACING.lg, gap: SPACING.md, borderWidth: 1, borderColor: COLORS.borderLight, ...SHADOWS.card },
  coreCardTop: { flexDirection: 'row', gap: SPACING.md },
  coreCardTitleRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 6 },
  coreCardTitle: { flex: 1, fontSize: 16, fontWeight: '700', color: COLORS.textDark, lineHeight: 21 },
  coreCardMeta: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginTop: 4 },
  coreCardDesc: { fontSize: 13, color: COLORS.textMid, lineHeight: 19 },
  coreBadge: { borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 2 },
  coreBadgeText: { fontSize: 9, fontWeight: '700', letterSpacing: 0.8 },

  // Points list
  pointsList: { gap: 6 },
  pointRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  pointText: { fontSize: 13, color: COLORS.textMid, flex: 1 },

  // Card actions
  coreCardActions: { flexDirection: 'row', gap: SPACING.sm, borderTopWidth: 1, borderTopColor: COLORS.borderLight + '80', paddingTop: SPACING.md },
  viewDetailsBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, borderWidth: 1.5, borderRadius: RADIUS.md, paddingVertical: 10 },
  viewDetailsBtnText: { fontSize: 13, fontWeight: '600' },
  enrollCardBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.md, paddingVertical: 10 },
  enrollCardBtnText: { color: '#fff', fontWeight: '700', fontSize: 13 },

  // Empty
  empty: { alignItems: 'center', paddingVertical: 60, gap: SPACING.md },
  emptyText: { color: COLORS.textLight, fontSize: 15 },

  // ─── Modal ───
  modalRoot: { flex: 1, backgroundColor: COLORS.backgroundLight },
  modalHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: SPACING.lg, paddingVertical: SPACING.md, backgroundColor: COLORS.white, borderBottomWidth: 1, borderBottomColor: COLORS.borderLight },
  modalBack: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: RADIUS.full, backgroundColor: COLORS.backgroundLight },
  modalHeaderTitle: { fontSize: 16, fontWeight: '700', color: COLORS.textDark },

  // Detail scroll
  detailScroll: { padding: SPACING.lg },

  // Detail header
  detailHeader: { alignItems: 'center', marginBottom: SPACING.xxl },
  detailBadge: { borderRadius: RADIUS.full, paddingHorizontal: 14, paddingVertical: 5, marginBottom: SPACING.sm },
  detailBadgeText: { fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  detailTitle: { fontSize: 22, fontWeight: '800', color: COLORS.textDark, textAlign: 'center' },
  detailTitleSub: { fontSize: 16, fontWeight: '600', color: COLORS.textMid, marginTop: 2, textAlign: 'center' },
  detailDesc: { fontSize: 13, color: COLORS.textLight, lineHeight: 20, textAlign: 'center', marginTop: SPACING.sm, paddingHorizontal: SPACING.md },

  // Format card
  formatCard: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: SPACING.lg, ...SHADOWS.card },
  formatCardLabel: { fontSize: 10, fontWeight: '800', color: COLORS.textLight, letterSpacing: 1, marginBottom: 4 },
  formatCardValue: { fontSize: 14, fontWeight: '600', color: COLORS.textDark },
  formatDivider: { height: 1, backgroundColor: COLORS.borderLight, marginVertical: SPACING.md },
  formatChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  formatChip: { backgroundColor: COLORS.primaryLight, borderRadius: RADIUS.full, paddingHorizontal: 10, paddingVertical: 4 },
  formatChipText: { fontSize: 11, fontWeight: '600', color: COLORS.primary },

  // Group label
  groupLabel: { fontSize: 10, fontWeight: '800', color: COLORS.textLight, letterSpacing: 1.2, marginBottom: SPACING.sm, marginTop: SPACING.lg },

  // Accordion
  accordionWrap: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.borderLight, borderLeftWidth: 3, marginBottom: SPACING.sm, overflow: 'hidden', ...SHADOWS.card },
  accordionHeader: { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, gap: SPACING.sm },
  accordionHeaderInfo: { flex: 1 },
  accordionTitle: { fontSize: 14, fontWeight: '700', color: COLORS.textDark },
  accordionSubtitle: { fontSize: 11, color: COLORS.textLight, marginTop: 1 },
  accordionBody: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.md, gap: SPACING.sm },

  // Level badge
  levelBadge: { width: 36, height: 36, borderRadius: RADIUS.md, alignItems: 'center', justifyContent: 'center' },
  levelBadgeText: { color: '#fff', fontWeight: '800', fontSize: 14 },

  // Section block
  sectionBlock: { marginBottom: 4 },
  sectionTitle: { fontSize: 11, fontWeight: '800', letterSpacing: 0.5, marginBottom: 3 },

  // Highlighted box
  highlightedBox: { borderRadius: RADIUS.sm, borderWidth: 1, paddingHorizontal: 10, paddingVertical: 5, marginBottom: 4 },
  highlightedText: { fontSize: 12, fontStyle: 'italic' },

  // Items
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  itemDot: { width: 5, height: 5, borderRadius: 3 },
  itemText: { fontSize: 12, color: COLORS.textMid, flex: 1 },

  // Tags
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: SPACING.sm },
  tag: { borderRadius: RADIUS.full, paddingHorizontal: 10, paddingVertical: 3 },
  tagText: { fontSize: 10, fontWeight: '700' },

  // Format row
  formatRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: SPACING.sm },
  formatText: { fontSize: 11, color: COLORS.textLight },

  // Play School
  playCard: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.borderLight, marginBottom: SPACING.sm, overflow: 'hidden', ...SHADOWS.card },
  playCardHeader: { flexDirection: 'row', alignItems: 'center', padding: SPACING.md, gap: SPACING.sm },
  playCardBody: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.md, gap: SPACING.sm },
  subjectRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  subjectLabel: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5, width: 55, marginTop: 4 },
  topicChips: { flex: 1, flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  topicChip: { borderRadius: RADIUS.full, paddingHorizontal: 8, paddingVertical: 3 },
  topicChipText: { fontSize: 11, fontWeight: '600' },

  // Sutras
  sutrasCard: { backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.borderLight, marginTop: SPACING.lg, marginBottom: SPACING.lg, ...SHADOWS.card },
  sutrasLabel: { fontSize: 10, fontWeight: '800', color: COLORS.textLight, letterSpacing: 1, marginBottom: SPACING.sm },
  sutrasChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  sutraChip: { borderRadius: RADIUS.full, paddingHorizontal: 10, paddingVertical: 4 },
  sutraChipText: { fontSize: 11, fontWeight: '600' },

  // Detail enroll
  detailEnroll: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: RADIUS.xl, paddingVertical: 16, marginTop: SPACING.lg, ...SHADOWS.elevated },
  detailEnrollText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});

export default ProgramsScreen;
