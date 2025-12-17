import { Plugin, Editor, MarkdownView } from 'obsidian';
import { FateCheck } from './src/logic/FateCheck';
import { DiscoverMeaning } from './src/logic/DiscoverMeaning';
import { RandomEvent } from './src/logic/RandomEvent';

import { NpcDialog } from './src/logic/NpcDialog';
import { NpcDialogModal } from './src/ui/NpcDialogModal';
import { NameGeneratorModal } from './src/ui/NameGeneratorModal';
import { ChallengeModal } from './src/ui/ChallengeModal';
import { DetailsModal } from './src/ui/DetailsModal';
import { DungeonModal } from './src/ui/DungeonModal';
import { DungeonSkew } from './src/logic/DungeonGenerator';
import { FateCheckModal } from './src/ui/FateCheckModal';
import { ExpectationModal } from './src/ui/ExpectationModal';
import { ExtendedNpcConversationModal } from './src/ui/ExtendedNpcConversationModal';
import { ImmersionModal } from './src/ui/ImmersionModal';
import { InterruptPlotPointModal } from './src/ui/InterruptPlotPointModal';
import { LocationModal } from './src/ui/LocationModal';
import { MonsterEncounterModal } from './src/ui/MonsterEncounterModal';
import { NextSceneModal } from './src/ui/NextSceneModal';
import { NpcActionModal } from './src/ui/NpcActionModal';
import { ObjectTreasureModal } from './src/ui/ObjectTreasureModal';
import { PayThePriceModal } from './src/ui/PayThePriceModal';
import { QuestModal } from './src/ui/QuestModal';
import { ScaleModal } from './src/ui/ScaleModal';
import { SettlementModal } from './src/ui/SettlementModal';
import { RandomTablesModal } from './src/ui/RandomTablesModal';
import { WildernessModal } from './src/ui/WildernessModal';

export interface DungeonState {
    mode: 'one-pass' | 'two-pass';
    isEntering: boolean; // One-Pass phase
    twoPassHasFirstDoubles: boolean; // Two-Pass phase 1 vs 2
    // Settings
    useD6ForPassage: boolean;
    passageSkew: DungeonSkew;
    isLingering: boolean;
    encounterSkew: DungeonSkew;
}

export default class JuiceOraclePlugin extends Plugin {
    private npcDialog: NpcDialog;
    public dungeonState: DungeonState = {
        mode: 'one-pass',
        isEntering: true,
        twoPassHasFirstDoubles: false,
        useD6ForPassage: false,
        passageSkew: DungeonSkew.None,
        isLingering: false,
        encounterSkew: DungeonSkew.None,
    };

    async onload() {
        this.npcDialog = new NpcDialog();

        // Register the 'juFate' command
        this.addCommand({
            id: 'juice-oracle-fate-check',
            name: 'Fate Check (juFate)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new FateCheckModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });


        // ...
        // Register the 'juDiscover' command
        this.addCommand({
            id: 'juice-oracle-discover-meaning',
            name: 'Discover Meaning (juDiscover)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                const generator = new DiscoverMeaning();
                const result = generator.generate();
                editor.replaceSelection(`Discover Meaning: ${result}`);
            }
        });

        // Register the 'juRandom' command
        this.addCommand({
            id: 'juice-oracle-random-tables',
            name: 'Random Tables (juRandom)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new RandomTablesModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juDialog' command
        this.addCommand({
            id: 'juice-oracle-npc-dialog',
            name: 'NPC Dialog (juDialog)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                const result = this.npcDialog.generate();
                editor.replaceSelection(`Dialog: ${result}`);
            }
        });

        // Register the 'juDialogReset' command
        this.addCommand({
            id: 'juice-oracle-npc-dialog-reset',
            name: 'Reset NPC Dialog (juDialogReset)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                const result = this.npcDialog.reset();
                editor.replaceSelection(`Dialog: ${result}`);
            }
        });

        // Register the 'juDialogSet' command
        this.addCommand({
            id: 'juice-oracle-npc-dialog-set',
            name: 'Set NPC Dialog Position (juDialogSet)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new NpcDialogModal(this.app, this.npcDialog, (result) => {
                    editor.replaceSelection(`Dialog: ${result}`);
                }).open();
            }
        });

        // Register the 'juName' command
        this.addCommand({
            id: 'juice-oracle-name-generator',
            name: 'Name Generator (juName)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new NameGeneratorModal(this.app, (result) => {
                    editor.replaceSelection(`Name: ${result}`);
                }).open();
            }
        });

        // Register the 'juChallenge' command
        this.addCommand({
            id: 'juice-oracle-challenge',
            name: 'Challenge (juChallenge)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new ChallengeModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juDetails' command
        this.addCommand({
            id: 'juice-oracle-details',
            name: 'Details (juDetails)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new DetailsModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juDungeon' command
        this.addCommand({
            id: 'juice-oracle-dungeon',
            name: 'Dungeon Generator (juDungeon)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new DungeonModal(this.app, this.dungeonState, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juExpect' command
        this.addCommand({
            id: 'juice-oracle-expectation',
            name: 'Expectation Check (juExpect)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new ExpectationModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juExtNPC' command
        this.addCommand({
            id: 'juice-oracle-extended-npc',
            name: 'Extended NPC Conversation (juExtNPC)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new ExtendedNpcConversationModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juImmersion' command
        this.addCommand({
            id: 'juice-oracle-immersion',
            name: 'Immersion (juImmersion)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new ImmersionModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juInterrupt' command
        this.addCommand({
            id: 'juice-oracle-interrupt',
            name: 'Interrupt / Plot Point (juInterrupt)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new InterruptPlotPointModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juLocation' command
        this.addCommand({
            id: 'juice-oracle-location',
            name: 'Location (juLocation)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new LocationModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juMonster' command
        this.addCommand({
            id: 'juice-oracle-monster',
            name: 'Monster Encounter (juMonster)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new MonsterEncounterModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juNext' command
        this.addCommand({
            id: 'juice-oracle-next-scene',
            name: 'Next Scene (juNext)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new NextSceneModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juNpcAction' command
        this.addCommand({
            id: 'juice-oracle-npc-action',
            name: 'NPC Action (juNpcAction)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new NpcActionModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juObject' command
        this.addCommand({
            id: 'juice-oracle-object-treasure',
            name: 'Object/Treasure (juObject)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new ObjectTreasureModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juPrice' command
        this.addCommand({
            id: 'juice-oracle-pay-the-price',
            name: 'Pay the Price (juPrice)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new PayThePriceModal(this.app, (result) => {
                    editor.replaceSelection(result);
                }).open();
            }
        });

        // Register the 'juWild' command
        this.addCommand({
            id: 'juice-oracle-wilderness',
            name: 'Wilderness (juWild)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new WildernessModal(this.app, (result) => {
                    editor.replaceSelection(result + '\n');
                }).open();
            }
        });

        // Register the 'juSettle' command
        this.addCommand({
            id: 'juice-oracle-settlement',
            name: 'Settlement (juSettle)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new SettlementModal(this.app, (result) => {
                    editor.replaceSelection(result + '\n');
                }).open();
            }
        });

        // Register the 'juQuest' command
        this.addCommand({
            id: 'juice-oracle-quest',
            name: 'Quest (juQuest)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new QuestModal(this.app, (result) => {
                    editor.replaceSelection(result + '\n');
                }).open();
            }
        });

        // Register the 'juScale' command
        this.addCommand({
            id: 'juice-oracle-scale',
            name: 'Scale (juScale)',
            editorCallback: (editor: Editor, view: MarkdownView) => {
                new ScaleModal(this.app, (result) => {
                    editor.replaceSelection(result + '\n');
                }).open();
            }
        });
    }

    onunload() {

    }
}
