/*
 * Public API Surface of speechrecorderng
 */


export {SpeechrecorderngModule} from './lib/speechrecorderng.module'
export {VERSION} from './lib/spr.module.version'
export {SPEECHRECORDER_ENVIRONMENT_DEFAULTS} from './lib/environment/environment.defaults'
export {SPEECHRECORDER_CONFIG} from './lib/spr.config'

export {ErrorHelper} from './lib/utils/utils'
export {UUID} from "./lib/utils/utils"
export {BundleI18nService,BundleI18nServiceImpl,LocalizableMessage} from "./lib/i18n/bundle-i18n-service.service"
export {Action} from "./lib/action/action";
export {ClassDescriptor,PropertyDescriptor,DataType,UiFieldHint,LocalizedMessage} from './lib/reflect/class_descriptor'

export {FitToPageComponent,FitToPageUtil} from "./lib/ui/fit_to_page_comp"
export {ResponsiveComponent} from './lib/ui/responsive_component'
export {MessageDialog} from "./lib/ui/message_dialog"
export {ReadyStateProvider} from "./lib/recorder_component"
export {AudioClip,Selection} from './lib/audio/persistor'
export {WavWriter} from './lib/audio/impl/wavwriter'
export {RecorderComponent} from './lib/recorder_component'
export {AudioPlayer, AudioPlayerListener, AudioPlayerEvent, EventType} from './lib/audio/playback/player'
export {AudioRecorder,AudioRecorderComponent} from './lib/speechrecorder/session/audiorecorder'
export {AudioDisplay} from './lib/audio/audio_display'
export {AudioDisplayPlayer} from './lib/audio/audio_player'
export {AudioClipUIContainer} from './lib/audio/ui/container'
export {ScrollPaneHorizontal} from './lib/audio/ui/scroll_pane_horizontal'
export {AudioDisplayScrollPane} from "./lib/audio/ui/audio_display_scroll_pane";
export {AudioContextProvider} from "./lib/audio/context";
export {AudioDisplayControl} from "./lib/audio/ui/audio_display_control"
export {LevelBar} from './lib/audio/ui/livelevel'

export {BasicService} from './lib/net/basic_service'
export {Project,AudioStorageType, AudioDevice,MediaCaptureFormat,AudioFormat,AudioStorageFormatEncoding,MediaStorageFormat} from './lib/speechrecorder/project/project'

export {ProjectService} from './lib/speechrecorder/project/project.service'
export {GlobSession,Session} from './lib/speechrecorder/session/session'
export {SessionService} from './lib/speechrecorder/session/session.service'
export {GlobSpeaker,Speaker} from './lib/speechrecorder/speaker/speaker'
export {SpeakerService} from './lib/speechrecorder/speaker/speaker.service'
export {ScriptService} from './lib/speechrecorder/script/script.service'
export {Script,Section,Group,PromptItem,Mediaitem,PromptPhase,Mode,Text,Block,Body,PromptDoc} from './lib/speechrecorder/script/script'

export {Prompter,PromptContainer,Prompting} from './lib/speechrecorder/session/prompting'
export {PromptitemUtil} from './lib/speechrecorder/script/script'
export {RecordingService} from './lib/speechrecorder/recordings/recordings.service'
export {AudioDataHolder,AudioSource,BasicAudioSource,AudioBufferSource} from './lib/audio/audio_data_holder'
export {RecordingFile,SprRecordingFile} from './lib/speechrecorder/recording'
export {RecordingFileService} from './lib/speechrecorder/session/recordingfile/recordingfile-service'
export {RecordingFileViewComponent} from './lib/speechrecorder/session/recordingfile/recording-file-view.component'
export {RecordingFilesComponent} from './lib/speechrecorder/session/recordingfile/recording-files.component'
export {RecordingFileUI} from './lib/speechrecorder/session/recordingfile/recording-file-u-i.component'
export {SpeechRecorderConfig,ApiType} from './lib/spr.config'
export {SpeechrecorderngComponent} from './lib/speechrecorderng.component'
