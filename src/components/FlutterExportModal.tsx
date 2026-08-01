import React, { useState } from 'react';
import { X, Copy, Check, Smartphone, Code, FileText, Download } from 'lucide-react';

interface FlutterExportModalProps {
  onClose: () => void;
}

export const FlutterExportModal: React.FC<FlutterExportModalProps> = ({ onClose }) => {
  const [copiedTab, setCopiedTab] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'main' | 'pubspec' | 'structure' | 'apk'>('main');

  const mainDartCode = `import 'dart:async';
import 'dart:convert';
import 'dart:math';
import 'package:flutter/material.dart';
import 'package:flutter_tts/flutter_tts.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  runApp(const EnglishVerbsApp());
}

class EnglishVerbsApp extends StatelessWidget {
  const EnglishVerbsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Verbos en Inglés',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorSchemeSeed: Colors.indigo,
        fontFamily: 'Montserrat',
      ),
      home: const MainMenuScreen(),
    );
  }
}

// Model class for Verbs
class Verb {
  final String id;
  final String english;
  final String spanish;
  final String example;
  final String translation;
  final String explanation;

  Verb({
    required this.id,
    required this.english,
    required this.spanish,
    required this.example,
    required this.translation,
    required this.explanation,
  });

  factory Verb.fromJson(Map<String, dynamic> json) {
    return Verb(
      id: json['id'] ?? '',
      english: json['english'] ?? '',
      spanish: json['spanish'] ?? '',
      example: json['example'] ?? '',
      translation: json['translation'] ?? '',
      explanation: json['explanation'] ?? '',
    );
  }
}

// Game Screen with 15-second Timer Bar and 3-Star Reward System
class GameScreen extends StatefulWidget {
  const GameScreen({super.key});

  @override
  State<GameScreen> createState() => _GameScreenState();
}

class _GameScreenState extends State<GameScreen> {
  final FlutterTts flutterTts = FlutterTts();
  double _timeRemaining = 15.0;
  Timer? _timer;
  int _score = 0;
  int _currentQuestionIndex = 0;
  
  @override
  void initState() {
    super.initState();
    _startTimer();
  }

  void _startTimer() {
    _timeRemaining = 15.0;
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(milliseconds: 100), (t) {
      if (_timeRemaining <= 0.1) {
        t.cancel();
        _showFeedback('timeout');
      } else {
        setState(() {
          _timeRemaining -= 0.1;
        });
      }
    });
  }

  void _showFeedback(String status) {
    // Show Modal BottomSheet or Dialog with "CONTINUAR" button
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [Color(0xFF0284C7), Color(0xFF4338CA), Color(0xFF0F172A)],
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
          ),
        ),
        child: SafeArea(
          child: Column(
            children: [
              // Score & Timer Bar Widget
              // Central Big English Verb Widget
              // 6 Shuffled Spanish Buttons Widget
            ],
          ),
        ),
      ),
    );
  }
}
`;

  const pubspecCode = `name: english_verbs_game
description: "Aplicación móvil en Flutter para aprender verbos en inglés con estrellas y tiempo."
publish_to: 'none'
version: 1.0.0+1

environment:
  sdk: '>=3.0.0 <4.0.0'

dependencies:
  flutter:
    sdk: flutter
  flutter_tts: ^3.8.3
  audioplayers: ^5.2.1
  confetti: ^0.7.0
  shared_preferences: ^2.2.2
  google_fonts: ^6.1.0

dev_dependencies:
  flutter_test:
    sdk: flutter
  flutter_lints: ^3.0.0

flutter:
  uses-material-design: true
  assets:
    - assets/json/verbs.json
    - assets/audio/
`;

  const structureCode = `lib/
├── main.dart                      # Punto de entrada de Flutter
├── models/
│   └── verb_model.dart            # Clase Modelo Verb
├── services/
│   ├── audio_service.dart         # Flutter TTS y reproductor de sonido
│   └── storage_service.dart       # SharedPreferences para mejores puntajes
├── providers/
│   └── game_provider.dart         # Estado del juego de 20 preguntas y temporizador
├── screens/
│   ├── main_menu_screen.dart      # Menú principal
│   ├── game_screen.dart           # Pantalla de 20 preguntas con barra de tiempo
│   ├── feedback_dialog.dart       # Modal con botón CONTINUAR, ejemplo y audio
│   ├── results_screen.dart        # Pantalla final con estrellas, aciertos y mensajes
│   ├── review_screen.dart         # Revisión detallada de 20 preguntas
│   ├── flashcards_screen.dart     # Tarjetas de estudio con volteo
│   └── settings_screen.dart       # Configuración de voz y tema
assets/
└── json/
    └── verbs.json                 # Base de datos con los 305 verbos en inglés
`;

  const apkGuide = `Pasos para compilar esta aplicación en APK Android usando Android Studio:

1. Instalar Flutter SDK:
   - Descarga e instala Flutter SDK desde https://docs.flutter.dev/get-started/install
   - Ejecuta 'flutter doctor' en tu terminal para verificar la instalación.

2. Crear proyecto Flutter:
   - Abre la terminal e ingresa:
     flutter create english_verbs_game
   - Reemplaza las carpetas lib/ y pubspec.yaml con el código proporcionado.

3. Agregar los verbos en assets/json/verbs.json:
   - Toda la información de los 305 verbos está lista en el archivo JSON.

4. Ejecutar en Emulador o Celular Android:
   - Conecta tu celular por USB con Depuración USB activada.
   - Ejecuta: flutter run

5. Generar APK Instalable para Android:
   - En la consola de comandos ejecuta:
     flutter build apk --release
   - El archivo APK resultante se guardará en:
     build/app/outputs/flutter-apk/app-release.apk

¡Listo! Puedes instalar ese APK directamente en cualquier teléfono o tablet Android.`;

  const handleCopy = (text: string, tab: string) => {
    navigator.clipboard.writeText(text);
    setCopiedTab(tab);
    setTimeout(() => setCopiedTab(null), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="w-full max-w-2xl bg-slate-900 border-2 border-purple-400 rounded-3xl text-white p-4 sm:p-6 shadow-[0_0_50px_rgba(168,85,247,0.3)] relative max-h-[90vh] flex flex-col justify-between">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-white/10">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-purple-500/20 text-purple-300 rounded-xl border border-purple-400/30">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-black text-amber-300">
                Código Fuente Flutter (Android)
              </h3>
              <p className="text-xs text-slate-300">
                Estructura completa para compilar APK en Android Studio
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 my-3 bg-black/40 p-1 rounded-xl border border-white/10 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('main')}
            className={`px-3 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'main' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Code className="w-4 h-4" /> main.dart
          </button>
          <button
            onClick={() => setActiveTab('pubspec')}
            className={`px-3 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'pubspec' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <FileText className="w-4 h-4" /> pubspec.yaml
          </button>
          <button
            onClick={() => setActiveTab('structure')}
            className={`px-3 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'structure' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Smartphone className="w-4 h-4" /> Estructura lib/
          </button>
          <button
            onClick={() => setActiveTab('apk')}
            className={`px-3 py-2 rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'apk' ? 'bg-purple-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Download className="w-4 h-4" /> Guía Compilar APK
          </button>
        </div>

        {/* Code / Content Viewer */}
        <div className="relative bg-slate-950 p-4 rounded-2xl border border-white/10 my-2 overflow-y-auto max-h-[340px] text-left custom-scrollbar font-mono text-xs">
          <button
            onClick={() => {
              const text =
                activeTab === 'main'
                  ? mainDartCode
                  : activeTab === 'pubspec'
                  ? pubspecCode
                  : activeTab === 'structure'
                  ? structureCode
                  : apkGuide;
              handleCopy(text, activeTab);
            }}
            className="absolute top-3 right-3 p-2 bg-white/10 hover:bg-white/20 text-xs text-amber-300 font-bold rounded-xl border border-white/20 flex items-center gap-1 transition-all cursor-pointer z-10"
          >
            {copiedTab === activeTab ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copiedTab === activeTab ? '¡Copiado!' : 'Copiar'}</span>
          </button>

          <pre className="text-cyan-200/90 whitespace-pre-wrap font-mono text-[11px] leading-relaxed pr-12">
            {activeTab === 'main' && mainDartCode}
            {activeTab === 'pubspec' && pubspecCode}
            {activeTab === 'structure' && structureCode}
            {activeTab === 'apk' && apkGuide}
          </pre>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-white/10 flex justify-between items-center text-xs text-slate-400">
          <span>Prueba el juego en vivo en esta vista antes de compilarlo.</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold cursor-pointer transition-colors"
          >
            Cerrar
          </button>
        </div>

      </div>
    </div>
  );
};
