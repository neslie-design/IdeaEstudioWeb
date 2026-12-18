# Registra la extensión en SketchUp. El código va en ideaestudio/main.rb.
require 'sketchup.rb'
require 'extensions.rb'

module IdeaEstudio
  VERSION = '0.1.0' unless const_defined?(:VERSION)

  unless file_loaded?(__FILE__)
    extension = SketchupExtension.new('IdeaEstudio', File.join(__dir__, 'ideaestudio', 'main'))
    extension.version = VERSION
    extension.description = 'Automatizaciones de IdeaEstudio para diseño de interiores.'
    Sketchup.register_extension(extension, true)
    file_loaded(__FILE__)
  end
end
